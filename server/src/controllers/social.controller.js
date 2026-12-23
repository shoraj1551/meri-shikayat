/**
 * Social Controller
 * Handles user search, connections, and messaging
 */

import User from '../models/User.js';
import Connection from '../models/Connection.js';
import Message from '../models/Message.js';
import logger from '../utils/logger.js';

const escapeRegex = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// --- User Search & Discovery ---

export const searchUsers = async (req, res) => {
    try {
        const { q } = req.query;
        if (!q || q.length < 2) {
            return res.status(400).json({ success: false, message: 'Search query must be at least 2 characters' });
        }

        const safePattern = escapeRegex(q.trim().slice(0, 64));
        const users = await User.find({
            $or: [
                { firstName: { $regex: safePattern, $options: 'i' } },
                { lastName: { $regex: safePattern, $options: 'i' } }
            ],
            _id: { $ne: req.user._id }
        })
            .select('firstName lastName email role location createdAt')
            .limit(25)
            .lean();

        res.json({ success: true, count: users.length, data: users });
    } catch (error) {
        logger.error('Error searching users', { error: error.message, stack: error.stack });
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getRecommendedUsers = async (req, res) => {
    try {
        const currentUser = await User.findById(req.user._id).select('location.city').lean();
        const city = currentUser?.location?.city;

        const query = { _id: { $ne: req.user._id } };
        if (city) {
            query['location.city'] = { $regex: escapeRegex(city), $options: 'i' };
        }

        const users = await User.find(query)
            .limit(5)
            .select('firstName lastName location')
            .lean();

        res.json({ success: true, data: users });
    } catch (error) {
        logger.error('Error fetching recommended users', { error: error.message, stack: error.stack });
        res.status(500).json({ success: false, message: error.message });
    }
};

// --- Connections ---

export const sendConnectionRequest = async (req, res) => {
    try {
        const { recipientId, type } = req.body;

        if (recipientId === req.user._id.toString()) {
            return res.status(400).json({ success: false, message: 'Cannot connect with yourself' });
        }

        const existing = await Connection.findOne({
            requester: req.user._id,
            recipient: recipientId
        }).select('_id').lean();

        if (existing) {
            return res.status(400).json({ success: false, message: 'Connection already exists' });
        }

        const status = type === 'follow' ? 'following' : 'pending';

        const connection = await Connection.create({
            requester: req.user._id,
            recipient: recipientId,
            type,
            status
        });

        res.status(201).json({ success: true, data: connection });
    } catch (error) {
        logger.error('Error sending connection request', { error: error.message, stack: error.stack });
        res.status(500).json({ success: false, message: error.message });
    }
};

export const respondToRequest = async (req, res) => {
    try {
        const { connectionId, action } = req.body;

        const connection = await Connection.findOne({
            _id: connectionId,
            recipient: req.user._id,
            status: 'pending'
        });

        if (!connection) {
            return res.status(404).json({ success: false, message: 'Connection request not found' });
        }

        connection.status = action === 'accept' ? 'accepted' : 'rejected';
        await connection.save();

        res.json({ success: true, data: connection });
    } catch (error) {
        logger.error('Error responding to connection request', { error: error.message, stack: error.stack });
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getMyNetwork = async (req, res) => {
    try {
        const connections = await Connection.find({
            $or: [
                { requester: req.user._id },
                { recipient: req.user._id, status: 'accepted' }
            ]
        })
            .populate('requester recipient', 'firstName lastName location')
            .limit(100)
            .lean();

        res.json({ success: true, data: connections });
    } catch (error) {
        logger.error('Error fetching network', { error: error.message, stack: error.stack });
        res.status(500).json({ success: false, message: error.message });
    }
};

// --- Messaging ---

export const sendMessage = async (req, res) => {
    try {
        const { recipientId, content } = req.body;

        if (!content || content.length > 2000) {
            return res.status(400).json({ success: false, message: 'Message content must be between 1 and 2000 characters' });
        }

        const message = await Message.create({
            sender: req.user._id,
            recipient: recipientId,
            content
        });

        res.status(201).json({ success: true, data: message });
    } catch (error) {
        logger.error('Error sending message', { error: error.message, stack: error.stack });
        res.status(500).json({ success: false, message: 'Failed to send message' });
    }
};

export const getConversation = async (req, res) => {
    try {
        const { userId } = req.params;

        const messages = await Message.find({
            $or: [
                { sender: req.user._id, recipient: userId },
                { sender: userId, recipient: req.user._id }
            ]
        })
            .sort({ createdAt: 1 })
            .limit(200)
            .populate('sender', 'firstName lastName')
            .lean();

        res.json({ success: true, data: messages });
    } catch (error) {
        logger.error('Error fetching conversation', { error: error.message, stack: error.stack });
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getInbox = async (req, res) => {
    try {
        const userId = req.user._id;
        const inbox = await Message.aggregate([
            {
                $match: {
                    $or: [{ sender: userId }, { recipient: userId }]
                }
            },
            { $sort: { createdAt: -1 } },
            {
                $group: {
                    _id: {
                        $cond: [{ $eq: ['$sender', userId] }, '$recipient', '$sender']
                    },
                    lastMessage: { $first: '$content' },
                    timestamp: { $first: '$createdAt' }
                }
            },
            { $sort: { timestamp: -1 } },
            { $limit: 50 },
            {
                $project: {
                    _id: 0,
                    userId: { $toString: '$_id' },
                    lastMessage: 1,
                    timestamp: 1
                }
            }
        ]);

        res.json({ success: true, data: inbox });
    } catch (error) {
        logger.error('Error fetching inbox', { error: error.message, stack: error.stack });
        res.status(500).json({ success: false, message: error.message });
    }
};
