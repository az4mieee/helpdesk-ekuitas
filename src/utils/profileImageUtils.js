// Utility functions for handling profile images

/**
 * Saves profile image to localStorage
 * @param {string} userId - The user ID
 * @param {string} imageDataUrl - The base64 encoded image data URL
 */
export const saveProfileImage = (userId, imageDataUrl) => {
  try {
    const profileImages = JSON.parse(localStorage.getItem('profileImages') || '{}');
    profileImages[userId] = imageDataUrl;
    localStorage.setItem('profileImages', JSON.stringify(profileImages));
  } catch (error) {
    console.error('Error saving profile image:', error);
  }
};

/**
 * Gets profile image from localStorage
 * @param {string} userId - The user ID
 * @returns {string|null} The base64 encoded image data URL or null if not found
 */
export const getProfileImage = (userId) => {
  try {
    const profileImages = JSON.parse(localStorage.getItem('profileImages') || '{}');
    return profileImages[userId] || null;
  } catch (error) {
    console.error('Error getting profile image:', error);
    return null;
  }
};

/**
 * Validates image file
 * @param {File} file - The image file to validate
 * @returns {object} Object with isValid boolean and error message if invalid
 */
export const validateImageFile = (file) => {
  if (!file) {
    return { isValid: false, error: 'File is required' };
  }

  // Check file type - only allow JPG and PNG
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
  if (!validTypes.includes(file.type)) {
    return { isValid: false, error: 'Invalid file type. Please upload a JPEG or PNG file.' };
  }

  // Check file size (max 2MB)
  const maxSize = 2 * 1024 * 1024; // 2MB in bytes
  if (file.size > maxSize) {
    return { isValid: false, error: 'File size exceeds 2MB limit.' };
  }

  return { isValid: true, error: null };
};

/**
 * Converts file to base64 data URL
 * @param {File} file - The file to convert
 * @returns {Promise<string>} Promise that resolves to base64 data URL
 */
export const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};