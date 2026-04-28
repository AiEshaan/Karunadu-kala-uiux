import { collection, getDocs, addDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

export async function isDatabaseEmpty(): Promise<boolean> {
  if (!db) return true;
  const snap = await getDocs(collection(db, 'artists'));
  return snap.empty;
}

export async function seedDatabase() {
  if (!db) return;

  const artists = [
    {
      name: "Master Chennappa",
      bio: "Master of Bidriware craft with over 40 years of experience in the silver inlay technique.",
      imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800",
      artForms: ["Bidriware", "Metal Inlay"],
      location: { latitude: 17.912, longitude: 77.518, address: "Bidar Fort Road", region: "Bidar" },
      whatsapp: "919876543210",
      isVerified: true,
      rating: 4.9,
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
      name: "Guru Venkatesh",
      bio: "Seventh-generation wooden toy maker from Channapatna specializing in lacquerware.",
      imageUrl: "https://images.unsplash.com/photo-1590004953392-5aba2e78594b?w=800",
      artForms: ["Lacquerware", "Toy Making"],
      location: { latitude: 12.652, longitude: 77.211, address: "Craft Complex", region: "Ramanagara" },
      isVerified: true,
      rating: 4.8,
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      name: "Smt. Gowramma",
      bio: "National Award winning Kasuti embroidery artisan preserving the ancient motifs of North Karnataka.",
      imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
      artForms: ["Kasuti Embroidery", "Handloom"],
      location: { latitude: 15.458, longitude: 75.007, address: "Dharwad Town", region: "Dharwad" },
      isVerified: true,
      rating: 4.7
    }
  ];

  const arts = [
    {
      title: "Silver Bidar Vase",
      description: "Traditional Bidriware vase featuring intricate silver wire inlay on zinc-copper alloy.",
      imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800",
      category: "Metalwork",
      region: "Bidar",
      history: "Developed in the 14th century during the rule of the Bahmani Sultans, Bidriware is a unique metal handicraft from Bidar. The technique was brought to India by Persian migrants and evolved into a distinctive style blending Indian and Islamic motifs.",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
      title: "Channapatna Wooden Soldier",
      description: "Hand-turned wooden toy coated with natural lacquer colors, safe for children and eco-friendly.",
      imageUrl: "https://images.unsplash.com/photo-1590004953392-5aba2e78594b?w=800",
      category: "Lacquerware",
      region: "Ramanagara",
      history: "Channapatna toys have been popular for over 200 years. Tipu Sultan, the ruler of Mysore, invited artisans from Persia to train local craftsmen in the art of making lacquerware toys. Today, it remains a protected Geographical Indication (GI) craft.",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      title: "Ilkal Silk Saree",
      description: "Traditional hand-woven silk saree with the unique 'tope-teni' sericulture technique.",
      imageUrl: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800",
      category: "Textiles",
      region: "Bagalkot",
      history: "Ilkal sarees take their name from the town of Ilkal in Bagalkot district. Local legends trace the origin of these sarees back to the 8th century AD. The distinctive pallu, joined to the body with a series of loops called 'tope-teni', remains its most recognizable feature through centuries."
    },
    {
      title: "Mysore Sandalwood Elephant",
      description: "Exquisite hand-carved miniature elephant made from pure Mysore sandalwood.",
      imageUrl: "https://images.unsplash.com/photo-1621252179027-94459d278660?w=800",
      category: "Woodwork",
      region: "Mysuru",
      history: "The 'Sandalwood City' of Mysore is world-renowned for its carvings. Sandalwood carving has been practiced here for generations, primarily by the Gudigar community. It is a GI-tagged product unique to this region."
    },
    {
      title: "Udupi Handloom Saree",
      description: "Breathable and soft cotton saree hand-woven by the weavers of উপকূলীয় (Coastal) Karnataka.",
      imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800",
      category: "Textiles",
      region: "Udupi",
      history: "Udupi sarees are known for their comfort and durability. Woven since the early 20th century, these sarees use a unique technique of sizing the yarn with wild starch, giving them a distinct feel."
    }
  ];

  const events = [
    {
      title: "Hampi Utsav 2026",
      description: "The grand celebration of Vijayanagara heritage with music, dance, and artisanal fairs held among the ruins of the ancient capital.",
      imageUrl: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800",
      startDate: new Date('2026-11-03').toISOString(),
      type: "Festival",
      location: "Hampi Heritage Site"
    },
    {
      title: "Mysore Dasara",
      description: "Experience the royal grandeur of the State Festival (Nada Habba) with the iconic Jumboo Savari procession and illuminated palace.",
      imageUrl: "https://images.unsplash.com/photo-1600665471415-397a7605d8f6?w=800",
      startDate: new Date('2026-10-12').toISOString(),
      type: "Royal Pageantry",
      location: "Mysore Palace Grounds"
    },
    {
      title: "Kambala Buffalo Race",
      description: "Witness the adrenaline-pumping traditional buffalo race in the muddy fields of coastal Karnataka, a ritual dedicated to Kadri Manjunatha.",
      imageUrl: "https://images.unsplash.com/photo-1598048145816-394f997f7481?w=800",
      startDate: new Date('2026-11-20').toISOString(),
      type: "Folk Sport",
      location: "Mangaluru"
    },
    {
      title: "Karaga Shaktyotsava",
      description: "One of the oldest festivals in Bengaluru, celebrating the goddess Draupadi with a midnight procession of the sacred floral Karaga.",
      imageUrl: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800",
      startDate: new Date('2026-04-15').toISOString(),
      type: "Spiritual Parade",
      location: "Bengaluru Pete Area"
    }
  ];

  const workshops = [
    {
      title: "Channapatna Toy Making",
      instructorName: "Guru Venkatesh",
      location: "Channapatna",
      artType: "Lacquerware"
    }
  ];

  const collections = { artists, arts, events, workshops };

  for (const [colName, data] of Object.entries(collections)) {
    for (const item of data) {
      await addDoc(collection(db, colName), item);
    }
  }
}
