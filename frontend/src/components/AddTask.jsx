import React, { useState } from "react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import api from "../lib/axios";

const AddTask = ({ handleNewTaskAdd }) => {
  const [newTask, setNewTask] = useState("");
  const addTask = async () => {
    const specialCharRegex = /[^a-zA-Z0-9\s\u00C0-\u1EF9]/;
    if (newTask.trim()) {
      try {
        await api.post("/tasks", { title: newTask });
        toast.success(`Nhiệm vụ ${newTask} đã được thêm!`);
        handleNewTaskAdd();
      } catch (error) {
        console.error("Thêm nhiệm vụ không thành công !");
        toast.error("Thêm nhiệm vụ không thành công!");
      }

      setNewTask("");
    } else {
      toast.error("Cần nhập nhiệm vụ! Không được để trống!");
    }

    if (specialCharRegex.test(newTask)) {
      toast.error("Nhiệm vụ không được chứa ký tự đặc biệt!");
      return;
    }
  };

  return (
    <Card className="p-6 border-0 bg-gradient-card shadow-custom-lg">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          type="Text"
          placeholder="Nhập nhiệm vụ"
          className="h-12 text-base bg-slate-50 sm:flex-1 border-border/50 focus:border-primary/50 focus:ring-primary/20"
          value={newTask}
          onChange={(event) => setNewTask(event.target.value)}
        />

        <Button variant="gradient" size="xl" className="px-6" onClick={addTask}>
          <Plus className="size-5" /> Thêm
        </Button>
      </div>
    </Card>
  );
};
export default AddTask;
