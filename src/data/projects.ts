export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
}

export const projects: Project[] = [
//   {
//     id: "llm-detect-ai-text",
//     title: "LLM Detect AI Generated Text",
//     description:
//       "Developed a classification system to distinguish between human-written and AI-generated text. Implemented feature engineering on linguistic patterns and trained ensemble models including RoBERTa and DeBERTa. Achieved competitive performance on the Kaggle competition leaderboard.",
//     tech: ["Python", "PyTorch", "Transformers", "Scikit-learn", "Kaggle"],
//     githubUrl: "https://github.com/zack-kong",
//   },
//   {
//     id: "adversarial-robustness",
//     title: "Adversarial Robustness Benchmark",
//     description:
//       "Built a comprehensive benchmarking framework for evaluating adversarial robustness of deep learning models. Implemented 15+ attack methods (FGSM, PGD, CW, etc.) and multiple defense strategies with automated evaluation pipelines and visualization tools.",
//     tech: ["Python", "PyTorch", "Foolbox", "Weights & Biases", "Docker"],
//     githubUrl: "https://github.com/zack-kong",
//   },
//   {
//     id: "computer-vision-pipeline",
//     title: "Real-time Object Detection Pipeline",
//     description:
//       "Designed and implemented an optimized real-time object detection pipeline using YOLOv8 and DeepSORT for multi-object tracking. Achieved 30+ FPS on edge devices through quantization and TensorRT optimization.",
//     tech: ["Python", "PyTorch", "YOLOv8", "TensorRT", "CUDA", "OpenCV"],
//     githubUrl: "https://github.com/zack-kong",
//     liveUrl: "#",
//   },
//   {
//     id: "federated-learning-framework",
//     title: "Privacy-Preserving Federated Learning Framework",
//     description:
//       "Implemented a federated learning framework with differential privacy guarantees. Features include adaptive noise calibration, heterogeneous client support, and comprehensive privacy accounting. Designed for secure collaborative training across decentralized data sources.",
//     tech: ["Python", "PyTorch", "Flower", "Differential Privacy", "gRPC"],
//     githubUrl: "https://github.com/zack-kong",
//   },
];
