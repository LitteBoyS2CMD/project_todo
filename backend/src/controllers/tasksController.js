import Task from "../models/Tasks.js";

export const getAllTasks = async (req, res) => {
  const { filter = "today" } = req.query;
  const now = new Date();
  let startDate;

  switch (filter) {
    case "today": {
      startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      break;
    }
    case "week": {
      const mondayDate =
        now.getDate() - (now.getDay() - 1) - (now.getDay() === 0 ? 7 : 0);
      startDate = new Date(now.getFullYear(), now.getMonth(), mondayDate);
      break;
    }
    case "month": {
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      break;
    }
    case "all":
    default: {
      startDate = null;
    }
  }

  const query = startDate ? { createdAt: { $gte: startDate } } : {};
  try {
    const result = await Task.aggregate([
      { $match: query },
      {
        $facet: {
          tasks: [{ $sort: { createdAt: -1 } }],
          activeCount: [{ $match: { status: "active" } }, { $count: "count" }],
          completeCount: [
            { $match: { status: "complete" } },
            { $count: "count" },
          ],
        },
      },
    ]);

    const tasks = result[0].tasks;
    const activeCount = result[0].activeCount[0]?.count || 0;
    const completeCount = result[0].completeCount[0]?.count || 0;
    res.status(200).json({ tasks, activeCount, completeCount });
  } catch (error) {
    console.error("Error", error);
    res.status(400);
  }
};
export const createTasks = async (req, res) => {
  try {
    const { title, _id } = req.body;

    const existingTitle = await Task.findOne({ title });
    if (existingTitle) {
      return res.status(409).json({ message: "Nhiệm vụ đã tồn tại!" });
    }

    if (_id) {
      const existingId = await Task.findById(_id);
      if (existingId) {
        return res.status(409).json({ message: "Nhiệm vụ đã tồn tại!" });
      }
    }

    const task = new Task({ title });
    const newTask = await task.save();
    res.status(200).json(newTask);
  } catch (error) {
    console.log("Error", error);
    res.status(400).json({ message: "Failed to create task." });
  }
};
export const updateTasks = async (req, res) => {
  try {
    const { title, status, completedAt } = req.body;
    const updateTask = await Task.findByIdAndUpdate(
      req.params.id,
      {
        title,
        status,
        completedAt,
      },
      { new: true }
    );
    if (!updateTask) {
      return res.status(404);
    }

    res.status(200).json(updateTask);
  } catch (error) {
    console.log("Error", error);
    res.status(400);
  }
};
export const deleteTasks = async (req, res) => {
  try {
    const deleteTask = await Task.findByIdAndDelete(req.params.id);

    if (!deleteTask) {
      return res.status(404);
    }

    res.status(200).json(deleteTask);
  } catch (error) {
    console.log("Error", error);
    res.status(400);
  }
};
