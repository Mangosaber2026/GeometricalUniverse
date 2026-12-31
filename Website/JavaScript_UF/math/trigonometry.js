// @ts-check

import { validateFiniteNum } from "../type-validators.js";


/**
 * @param {number} degrees 
 */
export function radians(degrees) {
    validateFiniteNum(degrees, "degrees value"); 

    return degrees * (Math.PI / 180);
}


/**
 * @param {number} radians 
 */
export function degrees(radians) {
    validateFiniteNum(radians, "radians value");

    return radians * (180 / Math.PI);
}


/**
 * @param {number} value
 */
export function arcTrigMaxMin(value) {
    validateFiniteNum(value, "value");

    return Math.max(-1, Math.min(1, value));
}


/**
 * @param {number} degrees 
 */
export function cosine(degrees) {
    validateFiniteNum(degrees, "degrees value");

    return Math.cos(radians(degrees));
}


/**
 * @param {number} degrees 
 */
export function sine(degrees) {
    validateFiniteNum(degrees, "degrees value");

    return Math.sin(radians(degrees));
}