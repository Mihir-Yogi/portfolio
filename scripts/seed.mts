/**
 * Seeds the database with the content from the previous portfolio.
 * Usage: npm run seed            (only fills empty collections)
 *        npm run seed -- --force (wipes and re-seeds content; keeps messages)
 */
import mongoose from "mongoose";
import { Certification, Experience, Project, Settings } from "../src/lib/models";

const force = process.argv.includes("--force");

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set (check .env.local).");
  await mongoose.connect(uri);

  if (force) {
    await Promise.all([Settings.deleteMany({}), Project.deleteMany({}), Experience.deleteMany({}), Certification.deleteMany({})]);
    console.log("Cleared existing content.");
  }

  if (!(await Settings.exists({ key: "site" }))) {
    await Settings.create({
      key: "site",
      name: "Mihir Yogi",
      role: "Computer Engineer · Full-stack & Computer Vision",
      headline: "I build *computer-vision* tools and full-stack web apps.",
      intro:
        "Computer Engineering student at Ganpat University focused on practical software: video-analysis systems with YOLOv8 and OpenCV, and production web apps with React, Node.js and MongoDB.",
      about:
        "I'm a B.Tech Computer Engineering student at the Institute of Technology, Ganpat University, graduating in June 2027. Before that I completed a Diploma in Computer Engineering in 2024.\n\nMost of my work sits where computer vision meets the web. My largest project, CCTV Insight, processes hours of surveillance footage with YOLOv8 and OpenCV and turns it into a searchable, frame-accurate timeline served by a FastAPI backend and a React interface.\n\nI also build full-stack products end to end: data modelling in MongoDB and SQL, REST APIs in Node.js and Express, authentication, and responsive React front-ends. I care about clear structure, readable code, and interfaces that stay out of the user's way.",
      location: "Gujarat, India",
      email: "work.mihiryogi@gmail.com",
      phone: "+91 7383296446",
      showPhone: false,
      available: true,
      availabilityText: "Open to internships and project collaborations",
      photoUrl: "/images/hero-portrait.jpg",
      aboutPhotoUrl: "/images/about-portrait.jpg",
      resumeUrl: "",
      socials: [
        { label: "GitHub", url: "https://github.com/Mihir-Yogi" },
        { label: "LinkedIn", url: "https://www.linkedin.com/in/mihiryogi/" },
      ],
      skills: [
        { name: "Computer vision", items: ["Python", "Ultralytics YOLOv8", "OpenCV", "FFmpeg"] },
        { name: "Backend", items: ["FastAPI", "Node.js", "Express", "REST APIs", "JWT auth"] },
        { name: "Frontend", items: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "Vite"] },
        { name: "Data", items: ["MongoDB", "Mongoose", "SQL / MySQL"] },
        { name: "Tooling", items: ["Git", "GitHub", "Docker", "Postman", "Linux"] },
      ],
      seoTitle: "Mihir Yogi — Full-stack & Computer Vision Developer",
      seoDescription:
        "Portfolio of Mihir Yogi, a Computer Engineering student building computer-vision systems and full-stack web applications with Python, React, Node.js and MongoDB.",
    });
    console.log("Seeded profile.");
  }

  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany([
      {
        slug: "cctv-insight",
        title: "CCTV Insight",
        tagline: "Find the moment, skip the hours: AI-assisted review of surveillance footage.",
        summary:
          "A forensic video-investigation platform that analyses long CCTV recordings with YOLOv8 and OpenCV, detects people, vehicles and zone breaches, and maps every event onto a zoomable, frame-accurate timeline.",
        category: "Computer vision",
        role: "Full-stack & CV developer",
        status: "completed",
        stack: ["Python", "FastAPI", "YOLOv8", "OpenCV", "FFmpeg", "React 19", "TypeScript", "Tailwind CSS", "MongoDB", "Docker"],
        coverUrl: "/images/projects/cctv_insight.jpg",
        repoUrl: "https://github.com/Mihir-Yogi/CCTV-Insight-",
        overview:
          "CCTV Insight converts raw surveillance recordings into searchable, indexed events. Investigators upload footage, the backend samples and analyses it, and the results appear on a multi-track timeline where every detection links straight to the exact frame.",
        challenge:
          "Reviewing security footage is slow and error-prone. Operators often sit through hours of static video to find an incident that lasts a few seconds, and existing tools offer little more than fast-forward.",
        solution:
          "Uploaded video is sampled at a configurable rate (1–10 FPS) with OpenCV to keep processing fast without a GPU bottleneck. YOLOv8 detects people and vehicles, and a spatial check flags entries into user-drawn polygon zones.\n\nEach detection is stored with its timestamp, class and confidence in MongoDB. The React front-end renders these as timeline tracks with zoom, density heatmaps and hover previews, and a custom player seeks to the exact frame.",
        features: [
          "Multi-track event timeline with 1×–10× zoom, density heatmap and hover thumbnails",
          "Frame-accurate player with frame stepping, 0.25×–8× playback and HH:MM:SS:FF timecodes",
          "Polygon and rectangle security zones drawn directly over the camera feed",
          "Filtering by entity type, confidence threshold and time window",
          "Operations dashboard with event frequency charts and processing-queue status",
        ],
        architecture: [
          { label: "Frontend", value: "React 19, TypeScript, Vite, Tailwind CSS, Recharts; canvas layer for zones and a custom timeline scrubber" },
          { label: "API", value: "FastAPI with Pydantic v2 and async background workers; chunked video serving" },
          { label: "Vision", value: "Ultralytics YOLOv8, OpenCV and FFmpeg behind a detection-engine abstraction" },
          { label: "Data", value: "MongoDB Atlas for timestamped events, zones and video metadata" },
        ],
        outcome:
          "Built as an academic and portfolio project. It uses Ultralytics YOLO (AGPL-3.0), OpenCV (Apache 2.0) and FFmpeg (LGPL/GPL).",
        featured: true,
        published: true,
        order: 1,
      },
      {
        slug: "suno-campus",
        title: "Suno Campus",
        tagline: "A campus social network for events, announcements and opportunities.",
        summary:
          "A centralised college platform where students discover hackathons and workshops, follow announcements, and register for events, with separate permissions for students, contributors and admins.",
        category: "Full-stack web app",
        role: "Full-stack developer",
        status: "completed",
        stack: ["React", "React Router", "Node.js", "Express", "MongoDB", "Mongoose", "JWT", "Vercel"],
        coverUrl: "/images/projects/sunocampus.jpg",
        liveUrl: "https://suno-campus.vercel.app",
        overview:
          "Suno Campus brings a college's scattered announcements, events and opportunities into one place, so students no longer have to follow a dozen group chats to keep up.",
        features: [
          "College-wide feed for announcements, opportunities and discussions",
          "Event discovery with search, registration, reminders and wishlists",
          "Role-based access for students, contributors and administrators",
          "JWT authentication with hashed passwords",
        ],
        architecture: [
          { label: "Frontend", value: "React with React Router and modular CSS" },
          { label: "API", value: "Node.js and Express REST API, JWT and bcrypt" },
          { label: "Data", value: "MongoDB Atlas with Mongoose models" },
          { label: "Hosting", value: "Vercel" },
        ],
        featured: false,
        published: true,
        order: 2,
      },
      {
        slug: "camops",
        title: "CamOps",
        tagline: "An operations desk for CCTV equipment, faults and field teams.",
        summary:
          "An internal tool for tracking CCTV inventory, equipment status and service history, with a workflow for reporting and resolving malfunctions and dashboards for day-to-day monitoring.",
        category: "Operations dashboard",
        role: "Full-stack developer",
        status: "ongoing",
        stack: ["React", "Chart.js", "Node.js", "Express", "MongoDB", "Netlify"],
        coverUrl: "/images/projects/camops.jpg",
        liveUrl: "https://cctvtracker.netlify.app/",
        overview:
          "CamOps helps a team keep track of CCTV assets across locations: what is installed where, what is working, and what needs attention.",
        features: [
          "Central inventory of cameras, locations and teams",
          "Fault reporting with priority and resolution tracking",
          "Live operational metrics and alert workflow",
          "Role-specific workspaces with full CRUD",
        ],
        architecture: [
          { label: "Frontend", value: "React with Chart.js dashboards" },
          { label: "API", value: "Node.js and Express" },
          { label: "Data", value: "MongoDB" },
          { label: "Hosting", value: "Netlify with continuous deployment" },
        ],
        featured: false,
        published: true,
        order: 3,
      },
    ]);
    console.log("Seeded projects.");
  }

  if ((await Experience.countDocuments()) === 0) {
    await Experience.insertMany([
      {
        kind: "education",
        title: "B.Tech, Computer Engineering",
        organization: "Institute of Technology, Ganpat University",
        location: "Gujarat, India",
        start: "",
        end: "Expected June 2027",
        order: 1,
      },
      {
        kind: "education",
        title: "Diploma, Computer Engineering",
        organization: "",
        location: "Gujarat, India",
        start: "",
        end: "June 2024",
        order: 2,
      },
    ]);
    console.log("Seeded education.");
  }

  if ((await Certification.countDocuments()) === 0) {
    await Certification.insertMany([
      { name: "Getting Started with Git and GitHub", issuer: "IBM", date: "May 2024", order: 1 },
      { name: "Introduction to Web Development with HTML, CSS, JavaScript", issuer: "IBM", date: "April 2024", order: 2 },
      { name: "Digital Productivity", issuer: "UNICEF · NIIT Foundation", date: "2024", order: 3 },
    ]);
    console.log("Seeded certifications.");
  }

  await mongoose.disconnect();
  console.log("Done.");
}

main().catch(async (err) => {
  console.error(err);
  await mongoose.disconnect();
  process.exit(1);
});
