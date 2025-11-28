import { User, VerificationResult } from "../types";

// Mock database of submitted video hashes to detect duplicates
// In a real app, this would be a Redis or SQL check
const SUBMITTED_HASHES = new Set<string>();

export const verifyOwnership = async (
  platform: 'TikTok' | 'Instagram' | 'YouTube',
  postUrl: string,
  user: User
): Promise<VerificationResult> => {
  return new Promise((resolve) => {
    // Simulate network delay and processing stages
    setTimeout(() => {
      // 1. Basic URL Validation
      if (!postUrl.toLowerCase().includes(platform.toLowerCase())) {
         resolve({
            status: 'REJECTED',
            fraudScore: 100,
            rejectionReason: `Invalid URL domain. Please provide a valid ${platform} link.`
         });
         return;
      }

      // 2. Extract Mock Metadata
      // This simulates fetching data from the Platform API (TikTok/IG Graph API)
      const mockMetadata = extractMockMetadata(postUrl, user);

      // 3. Ownership Check logic
      // We simulate checking if the video author matches the current user
      // Test Case: URL contains "stolen" or "other"
      if (postUrl.includes('stolen') || postUrl.includes('other')) {
         resolve({
            status: 'REJECTED',
            fraudScore: 95,
            rejectionReason: `Ownership Verification Failed. The video belongs to @${mockMetadata.author}, but you are logged in as ${user.name}.`
         });
         return;
      }

      // 4. Date Check
      // Ensure video is new
      const uploadDate = new Date(mockMetadata.uploadDate);
      const campaignStartDate = new Date();
      campaignStartDate.setDate(campaignStartDate.getDate() - 30); // Campaign started 30 days ago
      
      // Test Case: URL contains "old"
      if (postUrl.includes('old')) {
         resolve({
             status: 'REJECTED',
             fraudScore: 80,
             rejectionReason: "Content Too Old. This video was uploaded before the campaign started."
         });
         return;
      }

      // 5. AI Duplicate/Plagiarism Detection
      // We generate a pseudo-hash from the URL to simulate content fingerprinting
      const videoHash = btoa(postUrl).substring(0, 15);
      
      // Test Case: URL contains "duplicate" or we've seen this hash
      if (SUBMITTED_HASHES.has(videoHash) || postUrl.includes('duplicate')) {
        resolve({
            status: 'REJECTED',
            fraudScore: 99,
            rejectionReason: "Duplicate Content Detected. This video (or an exact copy) has already been submitted to our platform."
        });
        return;
      }

      // 6. AI Content Quality/Fraud Analysis
      // Test Case: URL contains "fake"
      if (postUrl.includes('fake')) {
          resolve({
              status: 'MANUAL_REVIEW',
              fraudScore: 65,
              rejectionReason: "AI Warning: Unusual view patterns detected. Flagged for manual admin review."
          });
          return;
      }

      // Success Path
      SUBMITTED_HASHES.add(videoHash);
      resolve({
        status: 'VERIFIED',
        fraudScore: 5, // Low risk
        metadata: mockMetadata
      });

    }, 3000); // 3 seconds to simulate the "Scanning" animation
  });
};

const extractMockMetadata = (url: string, user: User) => {
    // If testing "stolen" scenario, return a random author
    if (url.includes('stolen') || url.includes('other')) {
        return {
            platform: 'TikTok',
            author: 'random_user_123',
            uploadDate: new Date().toISOString(),
            views: 150
        };
    }
    
    // Otherwise return data matching the logged-in user
    // We assume the user's handle is derived from their name for this mock
    const derivedHandle = user.name.toLowerCase().replace(/\s+/g, '_') + '_dz';
    
    return {
        platform: 'TikTok',
        author: derivedHandle,
        uploadDate: new Date().toISOString(),
        views: Math.floor(Math.random() * 500) // Random starting views
    };
};