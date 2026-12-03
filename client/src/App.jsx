import { useEffect, useState } from "react";
import {
  Pickaxe,
  Rocket,
  Users,
  Zap,
  Settings,
  Trophy,
  Gift,
  Target,
  Gem,
  Coins,
  ChevronRight,
  Cpu,
  Radar,
  BatteryCharging,
  Bot,
  Star,
  ArrowLeft,
  CheckCircle2,
  Globe,
  Shield,
  Sparkles
} from "lucide-react";

import SpaceScene from "./SpaceScene.jsx";

const INITIAL_GAME = {
  coins: 25000,
  neb: 2500,
  level: 1,
  mined: 0,
  upgrades: [1, 1, 1, 1, 1],
  missions: [0, 0, 0],
  expedition: false
};

const UPGRADE_ITEMS = [
  {
    name: "Mining Drone",
    description: "Increases mining power",
    price: 500,
    icon: Bot
  },
  {
    name: "Energy Core",
    description: "Boosts energy production",
    price: 1000,
    icon: BatteryCharging
  },
  {
    name: "Quantum Scanner",
    description: "Discovers rare resources",
    price: 1500,
    icon: Radar
  },
  {
    name: "Space Reactor",
    description: "Improves passive production",
    price: 2000,
    icon: Zap
  },
  {
    name: "AI System",
    description: "Automates mining systems",
    price: 3000,
    icon: Cpu
  }
];

const MISSIONS = [
  {
    name: "Mine 1,000 NEB",
    description: "Collect cosmic resources",
    reward: 500,
    target: 1000,
    icon: Gem
  },
  {
    name: "Upgrade equipment",
    description: "Improve your mining station",
    reward: 1000,
    target: 1,
    icon: Cpu
  },
  {
    name: "Invite friends",
    description: "Build your space crew",
    reward: 1500,
    target: 3,
    icon: Users
  }
];

export default function App() {
  const [game, setGame] = useState(() => {
    try {
      const saved = localStorage.getItem("nebula-game");

      return saved
        ? { ...INITIAL_GAME, ...JSON.parse(saved) }
        : INITIAL_GAME;
    } catch {
      return INITIAL_GAME;
    }
  });

  const [screen, setScreen] = useState("mine");
  const [notice, setNotice] = useState("");
  const [missionTab, setMissionTab] = useState("Daily");

  useEffect(() => {
    localStorage.setItem("nebula-game", JSON.stringify(game));
  }, [game]);

  function showNotice(message) {
    setNotice(message);

    setTimeout(() => {
      setNotice("");
    }, 2500);
  }

  function mineResources() {
    const amount = 10 + game.upgrades[0] * 5;

    setGame(old => ({
      ...old,
      neb: old.neb + amount,
      mined: old.mined + amount,
      missions: [
        Math.min(
          1000,
          old.missions[0] + amount
        ),
        old.missions[1],
        old.missions[2]
      ]
    }));

    showNotice(`+${amount} NEB`);
  }

  function buyUpgrade(index) {
    const item = UPGRADE_ITEMS[index];

    if (game.coins < item.price) {
      showNotice("Not enough coins!");
      return;
    }

    setGame(old => ({
      ...old,
      coins: old.coins - item.price,
      upgrades: old.upgrades.map((value, i) =>
        i === index ? value + 1 : value
      ),
      missions: [
        old.missions[0],
        Math.min(1, old.missions[1] + 1),
        old.missions[2]
      ]
    }));

    showNotice(`${item.name} upgraded!`);
  }

  function claimMission(index) {
    const mission = MISSIONS[index];

    if (game.missions[index] < mission.target) {
      showNotice("Mission not completed!");
      return;
    }

    if (game.missions[index] === -1) {
      showNotice("Reward already claimed!");
      return;
    }

    setGame(old => ({
      ...old,
      coins: old.coins + mission.reward,
      missions: old.missions.map((value, i) =>
        i === index ? -1 : value
      )
    }));

    showNotice(`+${mission.reward} coins!`);
  }

  function startExpedition() {
    if (game.expedition) {
      showNotice("Expedition already active!");
      return;
    }

    setGame(old => ({
      ...old,
      expedition: true
    }));

    showNotice("Spaceship launched!");
  }

  const navigation = [
    {
      id: "mine",
      label: "MINE",
      icon: Pickaxe
    },
    {
      id: "upgrade",
      label: "UPGRADE",
      icon: Zap
    },
    {
      id: "explore",
      label: "EXPLORE",
      icon: Rocket
    },
    {
      id: "friends",
      label: "FRIENDS",
      icon: Users
    }
  ];

  return (
    <main className="game-shell">

      {/* HEADER */}

      <header className="topbar">

        <div className="player-card">
          <div className="avatar">🚀</div>

          <div>
            <strong>SPACE PLAYER</strong>
            <div className="level-text">
              LEVEL {game.level}
            </div>

            <div className="level-progress">
              <span />
            </div>
          </div>
        </div>

        <div className="currency">
          <Coins />
          <strong>
            {game.coins.toLocaleString()}
          </strong>
        </div>

        <div className="currency neb-currency">
          <Gem />
          <strong>
            {game.neb.toLocaleString()}
          </strong>
        </div>

        <button
          className="icon-button"
          onClick={() =>
            showNotice("Settings coming soon")
          }
        >
          <Settings />
        </button>

      </header>

      {/* EVENT */}

      <div className="event-banner">
        <Sparkles />

        <div>
          <strong>COSMIC EVENT</strong>
          <small>Explore the unknown galaxy</small>
        </div>

        <ChevronRight />
      </div>

      {/* MAIN CONTENT */}

      <section className="main-content">

        {/* MINE */}

        {screen === "mine" && (

          <section className="mine-screen">

            <div className="screen-heading">

              <div>
                <span className="eyebrow">
                  NEBULA STATION
                </span>

                <h1>SPACE MINER</h1>
              </div>

              <div className="rank-badge">
                <Trophy />
                <span>
                  TOP<br />100
                </span>
              </div>

            </div>

            <div className="scene-container">
              <SpaceScene />
            </div>

            <div className="mining-rate">
              <Zap />

              <strong>
                +{100 + game.upgrades[0] * 25}
              </strong>

              <span>MINING POWER</span>
            </div>

            <div className="neb-balance">
              <span>YOUR NEB BALANCE</span>

              <strong>
                {game.neb.toLocaleString()} NEB
              </strong>
            </div>

            <button
              className="mine-button"
              onClick={mineResources}
            >
              <Pickaxe />
              <span>MINE NEB</span>
              <Zap />
            </button>

            <div className="reward-card">
              <Gift />

              <span>DAILY REWARD</span>

              <strong>AVAILABLE SOON</strong>
            </div>

          </section>
        )}

        {/* UPGRADE */}

        {screen === "upgrade" && (

          <section className="content-screen">

            <ScreenTitle
              title="UPGRADE"
              subtitle="Improve your space station"
              onBack={() => setScreen("mine")}
            />

            <div className="upgrade-machine">

              <div className="machine-glow">
                ⚙️
              </div>

              <strong>NEBULA POWER CORE</strong>

              <span>ENERGY SYSTEM ONLINE</span>

            </div>

            <div className="upgrade-list">

              {UPGRADE_ITEMS.map((item, index) => {

                const Icon = item.icon;

                return (

                  <div
                    className="upgrade-row"
                    key={item.name}
                  >

                    <div className="upgrade-icon">
                      <Icon />
                    </div>

                    <div className="upgrade-info">
                      <strong>{item.name}</strong>
                      <small>{item.description}</small>
                    </div>

                    <div className="upgrade-level">
                      LV.{game.upgrades[index]}
                    </div>

                    <button
                      className="upgrade-button"
                      onClick={() => buyUpgrade(index)}
                    >
                      <span>
                        {item.price.toLocaleString()}
                      </span>

                      BUY
                    </button>

                  </div>

                );

              })}

            </div>

          </section>
        )}

        {/* EXPLORE */}

        {screen === "explore" && (

          <section className="content-screen">

            <ScreenTitle
              title="EXPLORE"
              subtitle="Discover distant planets"
              onBack={() => setScreen("mine")}
            />

            <div className="planet-display">

              <div className="planet planet-one">
                🌍
              </div>

              <div className="planet planet-two">
                🪐
              </div>

              <div className="planet planet-three">
                🌑
              </div>

              <div className="planet planet-main">
                🌎
              </div>

            </div>

            <div className="expedition-card">

              <span className="eyebrow">
                AVAILABLE PLANET
              </span>

              <h2>NEBULA PRIME</h2>

              <p>
                Discover mysterious cosmic resources.
              </p>

              <div className="expedition-reward">
                <Gem />
                3,500 – 7,000 NEB
              </div>

              <button
                className="primary-button"
                onClick={startExpedition}
                disabled={game.expedition}
              >
                <Rocket />

                {game.expedition
                  ? "EXPEDITION ACTIVE"
                  : "START EXPEDITION"}
              </button>

            </div>

            <div className="fleet-card">
              <Rocket />
              <span>SPACE FLEET</span>
              <strong>2 / 3</strong>
            </div>

          </section>
        )}

        {/* MISSIONS */}

        {screen === "missions" && (

          <section className="content-screen">

            <ScreenTitle
              title="MISSIONS"
              subtitle="Complete tasks and earn rewards"
              onBack={() => setScreen("mine")}
            />

            <div className="mission-tabs">

              {["Daily", "Weekly", "Special"].map(tab => (

                <button
                  key={tab}
                  className={
                    missionTab === tab
                      ? "selected"
                      : ""
                  }
                  onClick={() => setMissionTab(tab)}
                >
                  {tab}
                </button>

              ))}

            </div>

            <div className="mission-list">

              {MISSIONS.map((mission, index) => {

                const Icon = mission.icon;
                const progress = game.missions[index];

                const completed =
                  progress >= mission.target;

                const claimed = progress === -1;

                return (

                  <div
                    className="mission-row"
                    key={mission.name}
                  >

                    <div className="mission-icon">
                      <Icon />
                    </div>

                    <div className="mission-info">

                      <strong>{mission.name}</strong>

                      <small>
                        {mission.description}
                      </small>

                      <div className="progress-bar">
                        <span
                          style={{
                            width: `${
                              claimed
                                ? 100
                                : Math.min(
                                    100,
                                    progress /
                                      mission.target *
                                      100
                                  )
                            }%`
                          }}
                        />
                      </div>

                    </div>

                    <div className="mission-reward">
                      <Coins />
                      {mission.reward}
                    </div>

                    <button
                      className="go-button"
                      disabled={claimed}
                      onClick={() => claimMission(index)}
                    >
                      {claimed
                        ? <CheckCircle2 />
                        : completed
                          ? "CLAIM"
                          : "GO"}
                    </button>

                  </div>

                );

              })}

            </div>

          </section>
        )}

        {/* FRIENDS */}

        {screen === "friends" && (

          <section className="content-screen">

            <ScreenTitle
              title="FRIENDS"
              subtitle="Build your cosmic crew"
              onBack={() => setScreen("mine")}
            />

            <div className="friends-card">

              <Users />

              <h2>INVITE FRIENDS</h2>

              <p>
                Invite your friends and explore
                the galaxy together.
              </p>

              <div className="friend-reward">
                <Gift />
                REFERRAL REWARDS
              </div>

              <button
                className="primary-button"
                onClick={() =>
                  showNotice(
                    "Referral system coming soon"
                  )
                }
              >
                INVITE FRIENDS
              </button>

            </div>

          </section>
        )}

      </section>

      {/* BOTTOM NAVIGATION */}

      <nav className="bottom-nav">

        {navigation.map(item => {

          const Icon = item.icon;

          return (

            <button
              key={item.id}
              className={
                screen === item.id
                  ? "active"
                  : ""
              }
              onClick={() => setScreen(item.id)}
            >
              <Icon />
              <span>{item.label}</span>
            </button>

          );

        })}

      </nav>

      {/* MISSIONS SHORTCUT */}

      <button
        className="missions-shortcut"
        onClick={() => setScreen("missions")}
      >
        <Target />
        MISSIONS
      </button>

      {/* NOTIFICATION */}

      {notice && (
        <div className="toast">
          {notice}
        </div>
      )}

    </main>
  );
}

function ScreenTitle({
  title,
  subtitle,
  onBack
}) {

  return (

    <div className="screen-title">

      <button
        className="back-button"
        onClick={onBack}
      >
        <ArrowLeft />
      </button>

      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

    </div>

  );

              }
