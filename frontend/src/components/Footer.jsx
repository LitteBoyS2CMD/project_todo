import React from "react";
const Footer = ({ completedTasksCount = 0, activeTasksCount = 0 }) => {
  return (
    <>
    {completedTasksCount + activeTasksCount > 0 && (
      <div className="text-center">
        <p className="text-sm text-muted-foreground font-bold">
          {completedTasksCount > 0 && (
            <>Bạn đã hoàn thành {completedTasksCount} nhiệm vụ</>
          )}

          {completedTasksCount === 0 && activeTasksCount > 0 && (
            <>Bắt đầu {activeTasksCount} nhiệm vụ</>
          )}
        </p>
      </div>
    )}
  </>
  )
};
export default Footer;
