/**
 * Contact Information Service
 * Loads contact info from centralized config file
 */

import bundledContactInfo from '../../config/contact-info.json';

let contactInfo = bundledContactInfo;

/**
 * Load contact information from bundled config file
 */
export async function loadContactInfo() {
    return contactInfo;
}

/**
 * Get contact info (cached)
 */
export function getContactInfo() {
    return contactInfo;
}

/**
 * Get primary email
 */
export function getPrimaryEmail() {
    return contactInfo?.contact?.email?.primary || 'support@merishikayat.in';
}

/**
 * Get primary phone
 */
export function getPrimaryPhone() {
    return contactInfo?.contact?.phone?.primary || '+91 123 456 7890';
}

/**
 * Get all emails
 */
export function getAllEmails() {
    return contactInfo?.contact?.email || {};
}

/**
 * Get all phones
 */
export function getAllPhones() {
    return contactInfo?.contact?.phone || {};
}

/**
 * Get address
 */
export function getAddress() {
    return contactInfo?.contact?.address || {};
}

/**
 * Get social media links
 */
export function getSocialLinks() {
    return contactInfo?.contact?.social || {};
}

/**
 * Get office hours
 */
export function getOfficeHours() {
    return contactInfo?.contact?.hours || {};
}
