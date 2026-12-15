import type { BlogPost } from "../index"

const _gps_denied_navigation_lidar_terrain_matching: BlogPost = {
  slug: "gps-denied-navigation-lidar-terrain-matching",
  title: "GPS-Denied Navigation Explained: Matching LiDAR Heights to Terrain Maps",
  date: "2026-12-14",
  type: "explainer",
  cover_image: "/images/projects/lidarsat/flight-light.webp",
  cover_image_dark: "/images/projects/lidarsat/flight-dark.webp",
  cover_alt: "LidarSAT flight path and altitude plot from a simulated square survey mission",
  description:
    "How a drone can work out where it is without GPS by measuring the shape of the ground below and finding that shape on a public height map. An explainer based on LidarSAT, the research project I am building with three teammates.",
  tags: ["Research", "Python", "Embedded", "Engineering", "Learning"],
  projectSlug: "lidarsat",
  published: true,
  content: [
    {
      type: "p",
      text: "Almost everything that moves today relies on GPS to know where it is. GPS signals are also weak, which makes them easy to jam, spoof or lose under bridges and in valleys. A drone that loses GPS falls back on dead reckoning: it estimates how far it has moved from its motion sensors and adds that up. The estimate drifts. Small errors accumulate every second and after a few kilometres the drone can be hundreds of metres from where it thinks it is. LidarSAT, a research project I work on with three teammates in the [ENGINERDS](https://github.com/ENGNERDS) group, asks whether the ground itself can tell a drone where it is.",
    },
    {
      type: "h2",
      text: "The idea: the ground has a fingerprint",
    },
    {
      type: "p",
      text: "The technique is called terrain-referenced navigation. It is older than GPS. Cruise missiles in the 1970s used a version called [TERCOM](https://en.wikipedia.org/wiki/TERCOM) that compared radar altimeter readings with stored terrain maps. The modern version swaps radar for [LiDAR](https://oceanservice.noaa.gov/facts/lidar.html), a laser that measures distance very precisely. It also swaps classified maps for free public ones.",
    },
    {
      type: "ol",
      items: [
        "The drone flies at a known height, for example 30 m above its take-off point, measured with a barometer.",
        "A LiDAR pointing down measures the distance to whatever is underneath, for example 22 m.",
        "The difference says the surface below is 8 m high. That could be a house.",
        "As the drone flies on, it collects many of these heights. Together they form a height profile, a fingerprint of the ground it has crossed.",
        "Search a height map for the place where the same fingerprint appears. That place is where the drone is.",
      ],
    },
    {
      type: "h2",
      text: "Free maps with one metre detail",
    },
    {
      type: "p",
      text: "This only works with a detailed map and England has an excellent one. The [Environment Agency's](https://www.gov.uk/government/organisations/environment-agency) [National LIDAR Programme](https://www.data.gov.uk/dataset/f0db0249-f17b-4036-9e65-309148c97ce4/national-lidar-programme) surveyed the whole country from aircraft and publishes the result as a digital surface model with roughly one height value per square metre, free to use. Buildings, hedges, embankments and trees are all there. Because our real test flights will be in the UK, the same data serves as both the training ground and the reference map.",
    },
    {
      type: "callout",
      tone: "note",
      text: "A digital surface model includes buildings and vegetation, while a digital terrain model strips them away to bare earth. A downward LiDAR sees the surface, so the surface model is the right map to match against.",
    },
    {
      type: "h2",
      text: "Two ways to find the match",
    },
    {
      type: "h3",
      text: "The classic matcher",
    },
    {
      type: "p",
      text: "The classic approach slides the measured profile over every candidate position on the map and scores how well they agree, much like sliding a stencil over a drawing. The output is a heat map of where the drone probably is. Our baseline follows the system that won the [SPRIN-D](https://www.sprind.org) GNSS-denied navigation challenge, described by [Werner and colleagues in a 2025 paper](https://arxiv.org/abs/2510.01348). They matched height map gradients rather than raw heights and fused the matches with a particle filter, completing a 9 km flight below 25 m altitude on CPU hardware alone.",
    },
    {
      type: "h3",
      text: "The learned matcher",
    },
    {
      type: "p",
      text: "Our research question is whether a small neural network can do better, especially in hard cases: flat farmland with little relief, maps that are a few years old, trees in full summer leaf when the survey was flown in winter and sensors that return few points. The learned matcher has exactly the same input and output as the classic one, so the two can be swapped and compared fairly on the same data. Nobody can collect real LiDAR readings for every place on Earth, so it is trained on readings produced by our own simulator, with noise, beam width, dropouts and drift randomised for every sample so the network learns to ignore them.",
    },
    {
      type: "p",
      text: "A toy version of the idea, much simpler than the real matcher, fits in a few lines. It takes the heights measured along one straight flight line and slides them along the same line on the map:",
    },
    {
      type: "code",
      lang: "python",
      text: `import numpy as np

def match_scores(profile, map_line, sigma=0.5):
    # profile: heights measured along the flight line, one per metre
    # map_line: the same line on the height map, longer than the profile
    n = len(profile)
    errors = []
    for start in range(len(map_line) - n + 1):
        window = map_line[start:start + n]
        # compare shapes rather than absolute heights, so a constant barometer offset cancels out
        diff = (profile - profile.mean()) - (window - window.mean())
        errors.append(np.mean(diff ** 2))
    # turn errors into likelihoods: a small error means a likely position
    # sigma is the expected height noise in metres, so noisier sensors give flatter scores
    return np.exp(-np.array(errors) / (2 * sigma ** 2))

# the highest score is the best single guess, but the particle filter keeps every score
# because a flat field or a repeating street can match in several places at once`,
    },
    {
      type: "h2",
      text: "Turning matches into a position",
    },
    {
      type: "p",
      text: "A single match is never certain. A row of terraced houses looks much like the next row along. So neither matcher produces the final answer. That job belongs to a [particle filter](https://ieeexplore.ieee.org/document/978374/). It keeps thousands of guesses, called particles, about where the drone might be. Each time step it moves every particle the way the drone's motion sensors say the drone moved, scores each one against the matcher's heat map, keeps the likely ones and discards the rest. Over time the cloud of particles collapses onto the true position, even if individual matches were ambiguous.",
    },
    {
      type: "diagram",
      code: "flowchart LR\n  D[Height map tiles] --> S[Simulator: synthetic LiDAR]\n  S --> C[Classic matcher]\n  S --> L[Learned matcher]\n  C --> P[Particle filter]\n  L --> P\n  P --> E[Error against ground truth]",
      caption: "The five parts of LidarSAT. The two matchers are interchangeable, which is what makes the comparison fair.",
    },
    {
      type: "h2",
      text: "Cheap sensor or expensive sensor?",
    },
    {
      type: "p",
      text: "A scanning LiDAR fires thousands of points a second across a wide strip of ground and costs around $1,000. A single-point LiDAR measures one distance straight down and costs about 100 euros. The second research question is how much accuracy the cheap sensor gives up. If a single-point sensor is good enough, terrain navigation becomes realistic for small, low-cost drones. Our real drone is planned around the cheap sensor for exactly that reason.",
    },
    {
      type: "table",
      headers: ["Research question", "What answers it"],
      rows: [
        ["Can a learned matcher trained only on simulated data beat the classic method?", "Position error for both matchers on the same test areas"],
        ["How much accuracy does a cheap single-point LiDAR lose?", "The same comparison with each simulated sensor"],
        ["Does a system trained in simulation work on real flights?", "Error on logs from our own drone, with GPS kept on as ground truth"],
      ],
    },
    {
      type: "h2",
      text: "My part: the drone side",
    },
    {
      type: "p",
      text: "The team is four people, each owning a part from start to finish: [Louis Mensah](https://github.com/Louisomeg) leads the project and reviews everything, Emmanuel Ofori Mensah ([@mannycodes20](https://github.com/mannycodes20)) owns the data pipeline, Emmanuel Boachie ([@EB-Glitch08](https://github.com/EB-Glitch08)) owns the simulator and both matchers and I look after the repository and tooling, the flight path generator, error measurement and the drone build. The drone runs [ArduPilot](https://ardupilot.org), the open source autopilot. We do not write our own flight software. In version one the drone is a data recorder: it flies with GPS on and logs LiDAR, barometer, motion sensor and GPS data. The navigation is worked out afterwards on a laptop. GPS gives us the ground truth to measure each matcher against.",
    },
    {
      type: "p",
      text: "Before risking hardware I set up ArduPilot's [software-in-the-loop simulator](https://ardupilot.org/dev/docs/sitl-simulator-software-in-the-loop.html) and flew a scripted mission: take off to 30 m, fly a 200 m square at 10 m/s and land. The log showed the square to within a couple of metres and the height held at 30 m on every leg. Reading that log back is the subject of my next LidarSAT post, later this week.",
    },
    {
      type: "p",
      text: "Even if the learned matcher does not beat the classic method, that is still a result. We would know where it fails and why and there would still be a working classic system. That is the part of research I enjoy most: each question ends in a plot and a number rather than an opinion. The project overview is on the [LidarSAT project page](/projects/lidarsat).",
    },
    {
      type: "h2",
      text: "Further reading",
    },
    {
      type: "ol-links",
      items: [
        { text: "Werner et al. (2025): Kilometer-Scale GNSS-Denied UAV Navigation via Heightmap Gradients, the SPRIN-D winning system", url: "https://arxiv.org/abs/2510.01348" },
        { text: "Environment Agency: National LIDAR Programme on data.gov.uk", url: "https://www.data.gov.uk/dataset/f0db0249-f17b-4036-9e65-309148c97ce4/national-lidar-programme" },
        { text: "Wikipedia: TERCOM, the original terrain contour matching", url: "https://en.wikipedia.org/wiki/TERCOM" },
        { text: "Arulampalam et al. (2002): A tutorial on particle filters for online nonlinear/non-Gaussian Bayesian tracking, IEEE Transactions on Signal Processing", url: "https://ieeexplore.ieee.org/document/978374/" },
        { text: "NOAA: What is lidar?", url: "https://oceanservice.noaa.gov/facts/lidar.html" },
        { text: "ArduPilot: SITL simulator documentation", url: "https://ardupilot.org/dev/docs/sitl-simulator-software-in-the-loop.html" },
        { text: "ENGINERDS on GitHub", url: "https://github.com/ENGNERDS" },
        { text: "Louis Mensah (@Louisomeg), LidarSAT project lead", url: "https://github.com/Louisomeg" },
        { text: "Emmanuel Ofori Mensah (@mannycodes20), data pipeline", url: "https://github.com/mannycodes20" },
        { text: "@EB-Glitch08, simulator and matchers", url: "https://github.com/EB-Glitch08" },
      ],
    },
    {
      type: "h2",
      text: "Watch or listen",
    },
    {
      type: "video",
      youtubeId: "YBeVDxTHiYM",
      title: "Cyrill Stachniss: Particle filter in five minutes",
    },
    {
      type: "video",
      youtubeId: "aUkBa1zMKv4",
      title: "Andreas Svensson: Particle filter explained without equations",
    },
  ],
}

export default _gps_denied_navigation_lidar_terrain_matching
