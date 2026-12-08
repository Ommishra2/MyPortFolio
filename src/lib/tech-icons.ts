import {
  siAnsible,
  siBootstrap,
  siCss,
  siCucumber,
  siDiscord,
  siDocker,
  siFastapi,
  siFigma,
  siGit,
  siGithubactions,
  siGitlab,
  siGo,
  siGooglecloud,
  siGrafana,
  siGraphql,
  siHtml5,
  siJavascript,
  siKubernetes,
  siLinux,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siNotion,
  siObsidian,
  siPostgresql,
  siPostman,
  siPrometheus,
  siPython,
  siPytorch,
  siReact,
  siTailwindcss,
  siTerraform,
  siTypescript,
  siVuedotjs,
} from 'simple-icons';

export type TechCategory = 'Backend & Data' | 'Frontend' | 'Cloud & DevOps' | 'Tools & Others';

export interface AestheticTechIcon {
  name: string;
  category: TechCategory;
  path: string;
}

// Extracted server-side so only these 35 SVG path strings (~5 KB) are sent to the browser.
export const TECH_STACK_ICONS: AestheticTechIcon[] = [
  // Backend & Data
  { name: 'Python', category: 'Backend & Data', path: siPython.path },
  { name: 'Go', category: 'Backend & Data', path: siGo.path },
  { name: 'FastAPI', category: 'Backend & Data', path: siFastapi.path },
  { name: 'PostgreSQL', category: 'Backend & Data', path: siPostgresql.path },
  { name: 'PyTorch', category: 'Backend & Data', path: siPytorch.path },
  { name: 'Node.js', category: 'Backend & Data', path: siNodedotjs.path },
  { name: 'MongoDB', category: 'Backend & Data', path: siMongodb.path },
  { name: 'MySQL', category: 'Backend & Data', path: siMysql.path },
  { name: 'GraphQL', category: 'Backend & Data', path: siGraphql.path },
  { name: 'Terraform', category: 'Backend & Data', path: siTerraform.path },

  // Frontend
  { name: 'TypeScript', category: 'Frontend', path: siTypescript.path },
  { name: 'JavaScript', category: 'Frontend', path: siJavascript.path },
  { name: 'React', category: 'Frontend', path: siReact.path },
  { name: 'Next.js', category: 'Frontend', path: siNextdotjs.path },
  { name: 'Tailwind CSS', category: 'Frontend', path: siTailwindcss.path },
  { name: 'Vue.js', category: 'Frontend', path: siVuedotjs.path },
  { name: 'HTML5', category: 'Frontend', path: siHtml5.path },
  { name: 'CSS', category: 'Frontend', path: siCss.path },
  { name: 'Bootstrap', category: 'Frontend', path: siBootstrap.path },

  // Cloud & DevOps
  { name: 'Google Cloud', category: 'Cloud & DevOps', path: siGooglecloud.path },
  { name: 'Docker', category: 'Cloud & DevOps', path: siDocker.path },
  { name: 'Kubernetes', category: 'Cloud & DevOps', path: siKubernetes.path },
  { name: 'GitHub Actions', category: 'Cloud & DevOps', path: siGithubactions.path },
  { name: 'GitLab', category: 'Cloud & DevOps', path: siGitlab.path },
  { name: 'Prometheus', category: 'Cloud & DevOps', path: siPrometheus.path },
  { name: 'Grafana', category: 'Cloud & DevOps', path: siGrafana.path },
  { name: 'Ansible', category: 'Cloud & DevOps', path: siAnsible.path },
  { name: 'Postman', category: 'Cloud & DevOps', path: siPostman.path },
  { name: 'Linux', category: 'Cloud & DevOps', path: siLinux.path },

  // Tools & Others
  { name: 'Git', category: 'Tools & Others', path: siGit.path },
  { name: 'Obsidian', category: 'Tools & Others', path: siObsidian.path },
  { name: 'Figma', category: 'Tools & Others', path: siFigma.path },
  { name: 'Notion', category: 'Tools & Others', path: siNotion.path },
  { name: 'Gherkin', category: 'Tools & Others', path: siCucumber.path },
  { name: 'Discord', category: 'Tools & Others', path: siDiscord.path },
];
