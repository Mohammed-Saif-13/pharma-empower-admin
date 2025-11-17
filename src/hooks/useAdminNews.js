import { useState, useEffect } from "react";
import api from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { mockFetchNews, mockToggleVisibility } from "@/lib/mockApi"; // ✅ Import mock functions

export const useAdminNews = () => {
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const { toast } = useToast();

  const fetchNews = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // ✅ TEMPORARY: Use mock data instead of real API
      const response = await mockFetchNews();

      // Real API call (comment out for now)
      // const response = await api.get("/admin/news");

      setNews(response.data.articles || []);
    } catch (err) {
      setError(err.message);
      toast({
        title: "Error fetching news",
        description:
          err.response?.data?.message || "Failed to load news articles",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const toggleVisibility = async (articleId, currentStatus) => {
    try {
      // ✅ TEMPORARY: Use mock data instead of real API
      await mockToggleVisibility(articleId, !currentStatus);

      // Real API call (comment out for now)
      // const response = await api.put(`/admin/news/${articleId}/toggle`, {
      //   isVisible: !currentStatus,
      // });

      // Update local state
      setNews((prevNews) =>
        prevNews.map((article) =>
          article.id === articleId
            ? { ...article, isVisible: !currentStatus }
            : article
        )
      );

      toast({
        title: "Success",
        description: `Article ${
          !currentStatus ? "shown" : "hidden"
        } successfully`,
      });

      return { success: true };
    } catch (err) {
      toast({
        title: "Error",
        description:
          err.response?.data?.message || "Failed to update article visibility",
        variant: "destructive",
      });
      return { success: false };
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  return {
    news,
    isLoading,
    error,
    refetch: fetchNews,
    toggleVisibility,
  };
};
