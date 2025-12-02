import { useState, useEffect } from "react";
import "./App.css";

// Import all cat images dynamically using filename mapping
const imageFilenames = [
  "1D640FCF-A29E-4333-8320-2E677CE8D3FA",
  "3CDF6C62-4F07-4122-BBBE-71A53B2D8280",
  "3D507F5C-0BE9-4FE4-AD9C-7C94FE3E8607",
  "4DCEEFA9-1B41-4819-A4FB-B36773F36BE6",
  "4E72EEC2-C6DB-4836-BAC4-1AE08E3692BB",
  "7B5FB5A2-3054-4FB4-AE42-CBF6DF70B78F",
  "7C70C374-34F6-479C-909D-6B8F72E1DF49",
  "8C7C881E-F909-4399-868B-61FEED394D73",
  "13D29FA2-E890-46A0-A178-DAB6A95B28FF",
  "18C48EEA-9465-4105-9B68-0C1A15AF590E",
  "44EDD1D2-D070-4AF0-B144-5EB0C2B1E3FB",
  "44EE72B3-42A3-4340-B9D6-6579A136AD8C",
  "56C58117-D606-4713-A0BF-A5CC19034B84",
  "62EE88C0-A1B3-4367-9484-245063884DAA",
  "72AB7848-A72A-4DA0-A04B-678EC5E121A0",
  "96A8E9F4-F6A0-424C-AD05-FF8C38FC16E2",
  "98BD4CE1-D760-48E9-8C2B-F0A31D67250A",
  "305F5163-7957-45B3-BEAB-6CA225587D08",
  "483A8A9D-3DF3-4C60-8304-26B38B860828",
  "727E5BAE-EB8A-409F-A1FB-A84A418374D0",
  "731C3BD0-9191-4036-91A9-55F1744D52F0",
  "1148DC0F-00BB-4C87-8D36-DE2E65BA1B5A",
  "3478C761-ADE5-426E-A97F-0FFD1B9A2B10",
  "4110C6C6-181F-4999-9624-C08D0CA43B08",
  "7452D855-EB4F-4644-8067-6B3576F29851",
  "8166CB29-2D3A-4E5F-8FAD-7AD3C3DD9DD3",
  "7307890D-2DFD-4CE0-97B9-A38C8881FDD3",
  "AB949483-44E7-489A-ADD3-B7A66A7B1742",
  "B0B4E455-51CD-4797-BC0D-8A77A6EA34AF",
  "BA5B1667-D89C-4872-8854-FDEDBA8CE023",
  "BBD9B13B-AF78-43EF-A80E-66B8520D1981",
  "C5D1F594-87D7-406D-8CB3-60A064B4617A",
  "CAEE1A08-1C94-4465-8604-BE2A19A1E393",
  "CE3DD8CB-6E79-433D-A3EC-ADCFFD38F7CB",
  "E069CDBE-63BA-4446-A3F3-369F00DC35A7",
  "EAB73A1D-3762-425C-8808-88C96D9A80FB",
  "EAE8A8F2-1D71-458C-AA7A-D7CB15EB71CE",
  "EEB6289C-76B2-45C3-BF40-41E565A01E08",
  "F0BDFC12-5517-4C10-AE34-74DC44909506",
];

// Images array containing all cat photos - dynamically generated
const images = imageFilenames.map(
  (filename) => `/images/temp_image_${filename}.png`
);

function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [pawPrints, setPawPrints] = useState<
    { id: number; x: number; y: number }[]
  >([]);
  const [nextPawId, setNextPawId] = useState(0);
  const [funFactRevealed, setFunFactRevealed] = useState<{
    [key: number]: boolean;
  }>({});
  const [meows, setMeows] = useState<{ id: number; x: number; y: number }[]>(
    []
  );
  const [nextMeowId, setNextMeowId] = useState(0);

  // Fun facts about Coco
  const funFacts = [
    {
      id: 1,
      title: "Birthday Boy",
      content: "Coco was born on October 18th and is now two years old!",
      icon: "🎂",
    },
    {
      id: 2,
      title: "Favorite Toy",
      content: "Coco loves chasing rat toys and pouncing on them!",
      icon: "🐭",
    },
    {
      id: 3,
      title: "Nap Expert",
      content: "Coco can sleep up to 16 hours a day in the coziest spots!",
      icon: "😴",
    },
    {
      id: 4,
      title: "Foodie",
      content: "Coco's favorite treats are salmon and tuna!",
      icon: "🐟",
    },
    {
      id: 5,
      title: "Playful Personality",
      content: "Coco loves to play hide and seek and pounce on toys!",
      icon: "🎮",
    },
    {
      id: 6,
      title: "Cuddly Companion",
      content: "Despite being playful, Coco loves cuddles and belly rubs!",
      icon: "🤗",
    },
  ];

  // Add paw prints on mouse movement
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (Math.random() > 0.95) {
        // Only add paw prints occasionally
        const newPaw = {
          id: nextPawId,
          x: e.clientX,
          y: e.clientY,
        };

        setPawPrints((prev) => [...prev, newPaw]);
        setNextPawId((prev) => prev + 1);

        // Remove paw print after animation
        setTimeout(() => {
          setPawPrints((prev) => prev.filter((paw) => paw.id !== newPaw.id));
        }, 2000);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [nextPawId]);

  // Play meow sound
  const playMeow = (event?: React.MouseEvent) => {
    // Create a visual meow effect at the click position
    const newMeow = {
      id: nextMeowId,
      x: event ? event.clientX : window.innerWidth / 2,
      y: event ? event.clientY : window.innerHeight / 2,
    };

    setMeows((prev) => [...prev, newMeow]);
    setNextMeowId((prev) => prev + 1);

    // Remove meow after animation
    setTimeout(() => {
      setMeows((prev) => prev.filter((meow) => meow.id !== newMeow.id));
    }, 1500);
  };

  const toggleFunFact = (id: number, event?: React.MouseEvent) => {
    setFunFactRevealed((prev) => ({ ...prev, [id]: !prev[id] }));
    playMeow(event);
  };

  return (
    <div className="App">
      {/* Animated paw prints */}
      {pawPrints.map((paw) => (
        <div
          key={paw.id}
          className="paw-print"
          style={{ left: paw.x, top: paw.y }}
        >
          🐾
        </div>
      ))}

      {/* Meow effects */}
      {meows.map((meow) => (
        <div
          key={meow.id}
          className="meow-effect"
          style={{ left: meow.x, top: meow.y }}
        >
          Meow! 🐱
        </div>
      ))}

      {/* Header Section */}
      <header className="header-section">
        <div className="container">
          <h1 className="coco-title">
            <span className="letter" style={{ animationDelay: "0.1s" }}>
              C
            </span>
            <span className="letter" style={{ animationDelay: "0.2s" }}>
              o
            </span>
            <span className="letter" style={{ animationDelay: "0.3s" }}>
              c
            </span>
            <span className="letter" style={{ animationDelay: "0.4s" }}>
              o
            </span>
          </h1>
          <p className="subtitle">The Coolest Cat in the World! 🐱</p>
          <div className="cat-emoji">🐾</div>
        </div>
      </header>

      {/* Gallery Section */}
      <section className="section gallery-section">
        <div className="container">
          <h2 className="text-center mb-lg">Photo Gallery</h2>
          <div className="gallery-grid">
            {images.map((image: string, index: number) => (
              <div
                key={index}
                className="gallery-item"
                onClick={(e) => {
                  setSelectedImage(image);
                  playMeow(e);
                }}
              >
                <img src={image} alt={`Coco ${index + 1}`} />
                <div className="image-overlay">
                  <span>Click to see me! 🐱</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fun Facts Section */}
      <section className="section fun-facts-section">
        <div className="container">
          <h2 className="text-center mb-lg">Fun Facts About Coco</h2>
          <div className="fun-facts-grid">
            {funFacts.map((fact) => (
              <div
                key={fact.id}
                className={`fun-fact-card ${
                  funFactRevealed[fact.id] ? "revealed" : ""
                }`}
                onClick={(e: React.MouseEvent) => toggleFunFact(fact.id, e)}
              >
                <div className="fact-icon">{fact.icon}</div>
                <h3>{fact.title}</h3>
                <div className="fact-content">
                  {funFactRevealed[fact.id] && <p>{fact.content}</p>}
                  {!funFactRevealed[fact.id] && <p>Click to reveal! 🎁</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="image-modal" onClick={() => setSelectedImage(null)}>
          <div className="modal-content">
            <img src={selectedImage} alt="Coco" />
            <button
              className="close-btn"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
