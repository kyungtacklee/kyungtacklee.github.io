// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-kyungtack-lee",
    title: "Kyungtack Lee",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-cv",
          title: "CV",
          description: "Summary / Technical Focus / Experience / Education / Honors and Awards",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-news",
          title: "News",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "post-title-of-post",
      
        title: "Title of post",
      
      description: "Description of post",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/post_title/";
        
      },
    },{id: "post-title-of-post",
      
        title: "Title of post",
      
      description: "Description of post",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/post_title-copy/";
        
      },
    },{id: "news-received-the-best-dialogue-award-at-evs37-for-integrated-vehicle-stability-control-using-semi-active-suspension-and-differential-braking",
          title: 'Received the Best Dialogue Award at EVS37 for integrated vehicle stability control using...',
          description: "",
          section: "News",},{id: "news-received-the-excellence-prize-at-the-hl-global-r-amp-amp-d-tech-congress-for-hierarchical-integrated-chassis-control-using-differential-braking-and-suspension-damping",
          title: 'Received the Excellence Prize at the HL Global R&amp;amp;amp;D Tech Congress for hierarchical...',
          description: "",
          section: "News",},{id: "news-received-the-ksae-outstanding-paper-award-oral-session-for-lyapunov-informed-model-predictive-path-integral-control-for-robust-trailer-hitch-assist-under-perception-uncertainty",
          title: 'Received the KSAE Outstanding Paper Award (Oral Session) for “Lyapunov-Informed Model Predictive Path...',
          description: "",
          section: "News",},{id: "news-received-a-company-special-recognition-award-for-smart-hitching-assist-development-and-customer-demonstration",
          title: 'Received a Company Special Recognition Award for Smart Hitching Assist development and customer...',
          description: "",
          section: "News",},{id: "projects-continuous-curvature-path-planning",
          title: 'Continuous-Curvature Path Planning',
          description: "Bézier curve-based path generation for autonomous driving in complex environments.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/continuous-curvature-path-planning/";
            },},{id: "projects-e-corner-module-system-design",
          title: 'E-Corner Module System Design',
          description: "System design and interface development for integrated electric corner modules.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/e-corner-module-system-design/";
            },},{id: "projects-four-wheel-independent-steering-and-driving",
          title: 'Four-Wheel Independent Steering and Driving',
          description: "Adaptive-weight optimal control for path tracking with independently steered and driven wheels.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/four-wheel-independent-control/";
            },},{id: "projects-gear-system-design",
          title: 'Gear System Design',
          description: "Gear design, durability analysis, and engineering-tool development for automotive actuation systems.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/gear-system-design/";
            },},{id: "projects-minimum-risk-maneuver",
          title: 'Minimum Risk Maneuver',
          description: "Path tracking and deceleration during an automated driving fallback.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/minimum-risk-maneuver/";
            },},{id: "projects-smart-hitch-assist",
          title: 'Smart Hitch Assist',
          description: "Planning, control, and vehicle integration for automated trailer hitching under perception uncertainty.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/smart-hitch-assist/";
            },},{id: "projects-supervisory-chassis-control-for-autonomous-driving",
          title: 'Supervisory Chassis Control for Autonomous Driving',
          description: "How can a vehicle follow a planned trajectory when grip, speed, or actuator limits change?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/supervisory-vehicle-control/";
            },},{id: "projects-trailer-parking-assist",
          title: 'Trailer Parking Assist',
          description: "Multi-stage planning and control for parking a vehicle-trailer combination.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/trailer-parking-assist/";
            },},{id: "projects-vehicle-sideslip-estimation",
          title: 'Vehicle Sideslip Estimation',
          description: "Kalman-filter fusion of kinematic and dynamic estimates with a sliding mode observer.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/vehicle-sideslip-estimation/";
            },},{id: "projects-vehicle-stability-control-assist",
          title: 'Vehicle Stability Control Assist',
          description: "Vehicle-stability support through integrated chassis control and vehicle-state estimation.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/vehicle-stability-control-assist/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6B%79%75%6E%67%74%61%63%6B%6C%65%65@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/kyungtack-lee-807390135", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
