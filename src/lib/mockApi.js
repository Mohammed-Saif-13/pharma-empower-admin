// Mock data for development testing
export const mockNews = [
  {
    id: "1",
    title: "FDA Approves New Cancer Drug for Advanced Treatment",
    url: "https://example.com/news/1",
    source: "PharmaTimes",
    publishedAt: "2025-11-10T14:30:00Z",
    isVisible: true,
  },
  {
    id: "2",
    title: "Breakthrough in Alzheimer's Disease Research Announced",
    url: "https://example.com/news/2",
    source: "Medical News Today",
    publishedAt: "2025-11-12T09:15:00Z",
    isVisible: false,
  },
  {
    id: "3",
    title: "Global Vaccine Distribution Reaches New Milestone",
    url: "https://example.com/news/3",
    source: "WHO",
    publishedAt: "2025-11-14T16:45:00Z",
    isVisible: true,
  },
  {
    id: "4",
    title: "New Clinical Trial Shows Promise for Diabetes Treatment",
    url: "https://example.com/news/4",
    source: "Diabetes Care",
    publishedAt: "2025-11-13T11:20:00Z",
    isVisible: true,
  },
  {
    id: "5",
    title: "Pharmaceutical Industry Embraces AI for Drug Discovery",
    url: "https://example.com/news/5",
    source: "Tech in Pharma",
    publishedAt: "2025-11-15T08:00:00Z",
    isVisible: false,
  },
];

// Mock login function
export const mockLogin = (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === "admin@pharmaempower.com" && password === "admin123") {
        resolve({
          data: {
            token: "mock-jwt-token-12345",
            user: {
              id: "1",
              name: "Mohammed Saif",
              email: "admin@pharmaempower.com",
              role: "admin",
            },
          },
        });
      } else {
        reject({
          response: {
            data: {
              message: "Invalid email or password",
            },
          },
        });
      }
    }, 1000); // 1 second delay to simulate API call
  });
};

// Mock fetch news function
export const mockFetchNews = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: {
          articles: mockNews,
        },
      });
    }, 800);
  });
};

// Mock toggle visibility function
export const mockToggleVisibility = (articleId, isVisible) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: {
          success: true,
          message: "Visibility updated successfully",
        },
      });
    }, 500);
  });
};
