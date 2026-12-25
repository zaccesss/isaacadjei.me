const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons"

const STILL: Record<string, string> = {
  "aws-icon.svg": `${DEV}/amazonwebservices/amazonwebservices-original.svg`,
  "cpp-icon.svg": `${DEV}/cplusplus/cplusplus-original.svg`,
  "csharp-icon.svg": `${DEV}/csharp/csharp-original.svg`,
  "django-icon.svg": `${DEV}/django/django-plain.svg`,
  "docker-icon.svg": `${DEV}/docker/docker-original.svg`,
  "gcp-icon.svg": `${DEV}/googlecloud/googlecloud-original.svg`,
  "github-icon.svg": `${DEV}/github/github-original.svg`,
  "graphql-icon.svg": `${DEV}/graphql/graphql-plain.svg`,
  "java-icon.svg": `${DEV}/java/java-original.svg`,
  "js-icon.svg": `${DEV}/javascript/javascript-original.svg`,
  "kubernetes-icon.svg": `${DEV}/kubernetes/kubernetes-original.svg`,
  "mysql-icon.svg": `${DEV}/mysql/mysql-original.svg`,
  "python-icon.svg": `${DEV}/python/python-original.svg`,
  "raspberrypi-icon.svg": `${DEV}/raspberrypi/raspberrypi-original.svg`,
  "react-icon.svg": `${DEV}/react/react-original.svg`,
  "sass-icon.svg": `${DEV}/sass/sass-original.svg`,
  "ts-icon.svg": `${DEV}/typescript/typescript-original.svg`,
  "webpack-icon.svg": `${DEV}/webpack/webpack-original.svg`,
}

export const isMoving = (src: string) => src.includes("/techstack-generator@")

export function stillIcon(src: string): string | undefined {
  return isMoving(src) ? STILL[src.slice(src.lastIndexOf("/") + 1)] : undefined
}

export const DEEP_ICONS = [
  ...[
    "activision", "apacheecharts", "apple", "autodesk", "cloudinary", "davinciresolve", "dependabot", "ea", "epicgames",
    "iterm2", "ltspice", "lua", "micropython", "mqtt", "obsstudio", "radixui", "render", "resend", "rust", "sentry",
    "shadcnui", "steam", "stmicroelectronics", "threedotjs", "trivy", "ubisoft", "wakatime",
  ].map((name) => `simpleicons.org/${name}`),
  "/icons/kalilinux.svg",
  ...[
    "apple-original", "astro-original", "bash-original", "express-original", "flask-original", "gradle-original",
    "illustrator-plain", "markdown-original", "nextjs-original", "pandas-original", "photoshop-plain", "ros-original",
    "rust-original", "unity-original", "unrealengine-original", "visualstudio-plain", "wordpress-original",
  ].map((name) => `/${name}.svg`),
  "/aws-icon.svg",
  "/csharp-icon.svg",
  "/github-icon.svg",
  "/AMD_Logo.svg",
]

export const isDeepIcon = (src: string) => DEEP_ICONS.some((end) => src.endsWith(end))

export const DEEP_TWINS = ["/django-plain.svg", "/java-original.svg", "/mysql-original.svg"]

export const isDeepTwin = (still: string | undefined) => DEEP_TWINS.some((end) => still?.endsWith(end))
