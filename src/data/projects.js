import Currency from "../assets/images/currency.png";
import Todo from "../assets/images/todo.png";
import task_management from "../assets/images/Taskflow.png"
import taskflow_api from "../assets/images/taskflow-api.jpg";
import market_data_aggregator from "../assets/images/marketdata-aggregator.jpg";
export const projects = [

  {
  id: 1,
  title: "TaskFlow Pro — RESTful Backend API",
  image: taskflow_api,
  status: "Backend API",
  description:
    "Scalable task management REST API built with Python, FastAPI, and PostgreSQL—featuring JWT access & refresh token auth, SQLAlchemy 2.x ORM, Alembic migrations, Pydantic validation, and automated Pytest suite.",
  tech: [
    "Python",
    "FastAPI",
    "PostgreSQL",
    "SQLAlchemy",
    "Alembic",
    "Pydantic",
    "JWT Auth",
    "Pytest",
  ],
  github: "https://github.com/ahmed0-17/TaskFlow_Pro",
  live: "https://taskflow-proo-01ee7.containers.snapdeploy.app/docs#/",

  },
  {
    id: 2,
    title: "TaskFlow",
    image: task_management ,
    status:"Live",
    description: "Task Management app using Redux toolkit ,Tailwind CSS and Shadcn UI.",
    tech: ["React", "Redux Toolkit", "Tailwind", "Shadcn UI" ,"Recharts","React Router"],
    github: "https://github.com/ahmed0-17/TaskFlow",
    live: "https://task-flow-gilt-psi.vercel.app/",
  },
  {
  id: 3,
  title: "Crypto Market Data Aggregator",
  image:  market_data_aggregator,
  status: "Python Pipeline",
  description:
    "Automated Python data pipeline that fetches live cryptocurrency prices via external REST APIs, implements structured logging and exception handling, and persists timestamped snapshots to JSON.",
  tech: ["Python", "REST APIs", "JSON", "Logging", "HTTPX"],
  github: "https://github.com/ahmed0-17/Automated_market_data_aggregator",
  live: "",
},
 
];