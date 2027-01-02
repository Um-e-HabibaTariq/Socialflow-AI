
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function Calendar({ posts = [] }) {
  const [currentDate, setCurrentDate] = useState(new Date(2027, 0, 1));

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthName = currentDate.toLocaleString("default", {
    month: "long",
  });

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const getPostsForDay = (day) => {
    const date = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    return posts.filter((post) => post.date === date);
  };

  return (
    <div className="page-content">
      <div className="section-heading calendar-heading">
        <div>
          <h2>Content Calendar</h2>
          <p>View and manage your scheduled social media posts.</p>
        </div>

        <div className="calendar-navigation">
          <button type="button" onClick={previousMonth}>
            <ChevronLeft size={18} />
          </button>

          <h3>{monthName} {year}</h3>

          <button type="button" onClick={nextMonth}>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="calendar-grid">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div className="calendar-day-name" key={day}>
            {day}
          </div>
        ))}

        {Array.from({ length: firstDay }, (_, index) => (
          <div className="calendar-cell empty" key={`empty-${index}`} />
        ))}

        {Array.from({ length: daysInMonth }, (_, index) => {
          const day = index + 1;
          const dayPosts = getPostsForDay(day);

          return (
            <div className="calendar-cell" key={day}>
              <span className="calendar-date">{day}</span>

              <div className="calendar-posts">
                {dayPosts.map((post) => (
                  <div
                    className={`calendar-post ${post.status.toLowerCase()}`}
                    key={post.id}
                    title={`${post.client}: ${post.title}`}
                  >
                    {post.title}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Calendar;
