import { RESUME_FILENAME, RESUME_PATH } from '../data/profile';

export interface ResumeCheckResult {
  available: boolean;
  message: string;
}

/**
 * Checks whether the centralized resume PDF exists before triggering a download.
 * Verifies content-type so SPA HTML fallbacks are not mistaken for a valid PDF.
 */
export const downloadResume = async (): Promise<ResumeCheckResult> => {
  try {
    const response = await fetch(RESUME_PATH, { method: 'HEAD', cache: 'no-store' });
    const contentType = response.headers.get('content-type') || '';

    if (response.ok && contentType.toLowerCase().includes('pdf')) {
      const link = document.createElement('a');
      link.href = RESUME_PATH;
      link.download = RESUME_FILENAME;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      return {
        available: true,
        message: 'Downloading resume PDF...',
      };
    }
  } catch {
    // Fall through to graceful unavailable message
  }

  return {
    available: false,
    message:
      'Resume PDF is being updated and will be available here shortly. Please reach out via email or LinkedIn for a copy.',
  };
};

