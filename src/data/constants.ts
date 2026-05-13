import { Code, Video, PenTool, Layout, Palette, Megaphone } from "lucide-react";

export const PORTFOLIO_DATA = {
  name: "Dev Surtani",
  role: "Video Editor & Designer",
  tagline: "Crafting Stories Through Motion & Design",
  sub_headline: "Video Editor & Brand Designer — turning raw footage and ideas into compelling visual experiences.",
  stats: [
    { value: "50+", label: "Projects" },
    { value: "3+", label: "Years Experience" },
    { value: "20+", label: "Happy Clients" },
  ],
  skills: [
    "Premiere Pro",
    "After Effects",
    "DaVinci Resolve",
    "Photoshop",
    "Illustrator",
    "Figma",
    "Blender",
  ],
  about: [
    "I'm a creative mind obsessed with visual storytelling. My journey began with a simple camera and a passion for capturing moments, which quickly evolved into a dedicated pursuit of professional video editing and brand design.",
    "With a strong foundation in both motion and static design, I bridge the gap between aesthetics and functionality. Whether it's a fast-paced social media reel or a comprehensive brand identity system, my goal is to create work that resonates and leaves a lasting impression."
  ],
  services: [
    {
      title: "Video Editing",
      description: "Long-form, short-form, reels, YouTube, and cinematic ads.",
      icon: Video,
    },
    {
      title: "Motion Graphics",
      description: "Animated intros, titles, lower thirds, and complex visual effects.",
      icon: Layout,
    },
    {
      title: "Brand Identity",
      description: "Logos, visual systems, style guides, and complete brand overhauls.",
      icon: PenTool,
    },
    {
      title: "Social Media Content",
      description: "Thumb-stopping content optimized for Instagram, TikTok, and YouTube Shorts.",
      icon: Megaphone,
    },
  ],
  projects: [
    {
      id: "1",
      title: "Brand Film — XYZ Co.",
      category: "Video Editing",
      image: "https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "2",
      title: "Identity Redesign — Studio A",
      category: "Branding",
      image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "3",
      title: "YouTube Intro Pack",
      category: "Motion Graphics",
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "4",
      title: "Product Launch Reel",
      category: "Video Editing",
      image: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "5",
      title: "Fashion Campaign",
      category: "Social Media",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "6",
      title: "Tech Startup Identity",
      category: "Branding",
      image: "https://images.unsplash.com/photo-1557682250-33bd709cbe85?auto=format&fit=crop&q=80&w=800",
    },
  ],
  process: [
    { step: "01", title: "Discovery", description: "Understanding your goals, target audience, and the core message you want to convey." },
    { step: "02", title: "Concept", description: "Developing a creative direction, mood boards, and storyboards tailored to your brand." },
    { step: "03", title: "Production", description: "The execution phase—editing footage, designing assets, and animating graphics." },
    { step: "04", title: "Review", description: "Collaborative feedback rounds to ensure the final product aligns perfectly with your vision." },
    { step: "05", title: "Delivery", description: "Handing off final polished files in all required formats and specs." },
  ],
  testimonials: [
    {
      name: "Sarah Jenkins",
      role: "Marketing Director at VibeCo",
      quote: "Dev transformed our raw footage into a masterpiece. The pacing, the color grading, everything was just perfect.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    },
    {
      name: "Marcus Thorne",
      role: "Founder, Thorne Creatives",
      quote: "The brand identity Dev designed for us elevated our agency's perception immediately. True professional.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    },
    {
      name: "Elena Rodriguez",
      role: "Content Creator",
      quote: "My YouTube retention rates skyrocketed after Dev took over the editing. The motion graphics add so much value.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    },
  ]
};
