/**
 * @param {number} degrees 
 */
export function radians(degrees) {
    if (!Number.isFinite(degrees)) {
        throw new TypeError(
            "Supplied degrees parameter must be in a number!"
        );
    }    

    return degrees * (Math.PI / 180);
}


/**
 * @param {number} degrees 
 */
export function cosine(degrees) {
    if (!Number.isFinite(degrees)) {
        throw new TypeError(
            "Supplied degrees parameter must be in a number!"
        );
    }   

    return Math.cos(radians(degrees));
}


/**
 * @param {number} degrees 
 */
export function sine(degrees) {
    if (!Number.isFinite(degrees)) {
        throw new TypeError(
            "Supplied degrees parameter must be in a number!"
        );
    }

    return Math.sin(radians(degrees));
}