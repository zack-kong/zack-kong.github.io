export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  abstract: string;
  pdfUrl?: string;
  codeUrl?: string;
  bibtex?: string;
  projectUrl?: string;
}

export const publications: Publication[] = [
//   {
//     id: "sample-2026",
//     title: "Towards Robust AI Systems: A Survey of Adversarial Attacks and Defenses in Deep Learning",
//     authors: "KONG Runze, J. Smith, L. Wang",
//     venue: "Proceedings of the International Conference on Machine Learning (ICML)",
//     year: 2026,
//     abstract:
//       "Deep learning models have demonstrated remarkable performance across various domains, yet they remain vulnerable to adversarial perturbations. This survey systematically reviews the landscape of adversarial attacks and defense mechanisms in modern deep learning systems. We categorize attack methodologies, analyze their effectiveness, and evaluate contemporary defense strategies including adversarial training, input transformations, and certified robustness methods. Our analysis reveals key open challenges and promising directions for building truly robust AI systems.",
//     pdfUrl: "#",
//     codeUrl: "#",
//     bibtex: `@inproceedings{kong2026robust,
//   title={Towards Robust AI Systems: A Survey of Adversarial Attacks and Defenses in Deep Learning},
//   author={Kong, Runze and Smith, J. and Wang, L.},
//   booktitle={Proceedings of ICML},
//   year={2026}
// }`,
//     projectUrl: "#",
//   },
//   {
//     id: "sample-2025",
//     title: "Efficient Vision Transformer Compression via Structured Pruning and Knowledge Distillation",
//     authors: "KONG Runze, Y. Chen",
//     venue: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
//     year: 2025,
//     abstract:
//       "Vision Transformers (ViTs) have achieved state-of-the-art results in many computer vision tasks, but their computational overhead limits deployment on resource-constrained devices. We propose a novel compression framework that combines structured pruning with knowledge distillation to reduce ViT parameters by 60% while maintaining 95% of the original accuracy. Our method operates on the attention heads and MLP layers simultaneously, leveraging a teacher-student paradigm to guide the pruning process. Experiments on ImageNet demonstrate significant speedups with minimal accuracy degradation.",
//     pdfUrl: "#",
//     codeUrl: "#",
//     bibtex: `@inproceedings{kong2025efficient,
//   title={Efficient Vision Transformer Compression via Structured Pruning and Knowledge Distillation},
//   author={Kong, Runze and Chen, Y.},
//   booktitle={Proceedings of CVPR},
//   year={2025}
// }`,
//   },
//   {
//     id: "sample-2024",
//     title: "Federated Learning with Differential Privacy: A Practical Framework for Secure Collaborative Training",
//     authors: "KONG Runze, A. Kumar, M. Zhang",
//     venue: "Neural Information Processing Systems (NeurIPS)",
//     year: 2024,
//     abstract:
//       "Federated learning enables collaborative model training across decentralized data sources while preserving data privacy. However, traditional federated learning approaches remain vulnerable to gradient leakage attacks. We present a practical framework that integrates differential privacy mechanisms into the federated learning pipeline, providing provable privacy guarantees against inference attacks. Our approach introduces an adaptive noise calibration strategy that balances privacy budget across heterogeneous clients, achieving strong privacy guarantees with less than 3% accuracy degradation on standard benchmarks.",
//     pdfUrl: "#",
//     codeUrl: "#",
//     bibtex: `@inproceedings{kong2024federated,
//   title={Federated Learning with Differential Privacy: A Practical Framework for Secure Collaborative Training},
//   author={Kong, Runze and Kumar, A. and Zhang, M.},
//   booktitle={Proceedings of NeurIPS},
//   year={2024}
// }`,
//     projectUrl: "#",
//   },
];
