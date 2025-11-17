import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export const useCRUD = (initialData = [], entityName = "Item") => {
  const [data, setData] = useState(initialData);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const { toast } = useToast();

  const handleView = (item) => {
    setSelectedItem(item);
    setIsViewOpen(true);
  };

  const handleEdit = (item) => {
    setSelectedItem(item);
    setIsEditOpen(true);
  };

  const handleAdd = () => {
    setSelectedItem(null);
    setIsAddOpen(true);
  };

  const handleDelete = (id) => {
    if (
      confirm(
        `Are you sure you want to delete this ${entityName.toLowerCase()}?`
      )
    ) {
      setData(data.filter((item) => item.id !== id));
      toast({
        title: "Success",
        description: `${entityName} deleted successfully`,
      });
    }
  };

  const handleCreate = (newItem) => {
    const item = { ...newItem, id: String(data.length + 1) };
    setData([...data, item]);
    setIsAddOpen(false);
    toast({
      title: "Success",
      description: `${entityName} created successfully`,
    });
  };

  const handleUpdate = (updatedItem) => {
    setData(
      data.map((item) => (item.id === updatedItem.id ? updatedItem : item))
    );
    setIsEditOpen(false);
    toast({
      title: "Success",
      description: `${entityName} updated successfully`,
    });
  };

  return {
    data,
    setData,
    selectedItem,
    isViewOpen,
    setIsViewOpen,
    isEditOpen,
    setIsEditOpen,
    isAddOpen,
    setIsAddOpen,
    handleView,
    handleEdit,
    handleAdd,
    handleDelete,
    handleCreate,
    handleUpdate,
  };
};
