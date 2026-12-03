import type { Locale } from "@/lib/i18n";
import type { SeedCategory, SeedChapter } from "./seed-content";

interface CatCopy {
  title: string;
  short: string;
  description: string;
  vehicles: string[];
}

const CATEGORY_TRANSLATIONS: Record<Exclude<Locale, "ro">, Record<string, CatCopy>> = {
  fr: {
    AM: {
      title: "Cyclomoteurs",
      short: "Cyclomoteurs à 2 ou 3 roues et quadricycles légers (≤ 45 km/h).",
      description:
        "Couvre les cyclomoteurs jusqu'à 50 cm³ (ou 4 kW électrique) et quadricycles légers. Priorité à la signalisation, à la visibilité et au placement sur la chaussée.",
      vehicles: ["Cyclomoteurs à 2 ou 3 roues (max. 45 km/h)", "Quadricycles légers (≤ 425 kg à vide)"],
    },
    A1: {
      title: "Motos légères",
      short: "Motocyclettes jusqu'à 125 cm³ et 11 kW.",
      description:
        "Destinée aux motos légères de 125 cm³ maximum (≤ 11 kW, rapport ≤ 0,1 kW/kg) et aux tricycles à moteur jusqu'à 15 kW.",
      vehicles: ["Motos ≤ 125 cm³, ≤ 11 kW", "Tricycles à moteur ≤ 15 kW"],
    },
    A2: {
      title: "Motos intermédiaires",
      short: "Motocyclettes d'une puissance maximale de 35 kW.",
      description:
        "Couvre les motos jusqu'à 35 kW (rapport puissance/poids ≤ 0,2 kW/kg), avec maîtrise du freinage d'urgence et des trajectoires.",
      vehicles: ["Motos ≤ 35 kW (rapport ≤ 0,2 kW/kg)"],
    },
    A: {
      title: "Toutes motos",
      short: "Motocyclettes sans limitation de puissance et tricycles > 15 kW.",
      description:
        "Toutes les motocyclettes avec ou sans side-car et tricycles > 15 kW. Inclut la conduite préventive, l'anticipation en courbe et les règles spécifiques deux-roues.",
      vehicles: ["Motos de toute puissance", "Tricycles à moteur > 15 kW"],
    },
    B1: {
      title: "Quadricycles lourds",
      short: "Quadricycles à moteur jusqu'à 450 kg (600 kg marchandises).",
      description:
        "Préparation pour les quadricycles lourds à moteur, avec accent sur la circulation urbaine, les priorités et la signalisation.",
      vehicles: ["Quadricycles lourds ≤ 450 kg (passagers)", "Quadricycles ≤ 600 kg (marchandises)"],
    },
    B: {
      title: "Voitures particulières",
      short: "Véhicules légers jusqu'à 3 500 kg et 8 places passagers max.",
      description:
        "La catégorie la plus demandée : voitures et utilitaires légers ≤ 3 500 kg (8+1 places max.), y compris avec remorque légère jusqu'à 750 kg.",
      vehicles: [
        "Véhicules ≤ 3 500 kg et ≤ 8+1 places",
        "Ensemble avec remorque ≤ 750 kg (ou > 750 kg si PTAC total ≤ 3 500 kg)",
      ],
    },
    BE: {
      title: "Voiture + remorque lourde",
      short: "Véhicule catégorie B avec remorque de 750 à 3 500 kg.",
      description:
        "Règles d'attelage, répartition des charges, distances de freinage et limitations spécifiques aux ensembles avec remorque lourde.",
      vehicles: ["Véhicule tracteur cat. B + remorque ≤ 3 500 kg"],
    },
    C1: {
      title: "Camions moyens",
      short: "Véhicules de transport entre 3 500 kg et 7 500 kg.",
      description:
        "Catégorie intermédiaire pour la distribution et le transport de marchandises entre 3,5 et 7,5 tonnes, avec remorque légère ≤ 750 kg.",
      vehicles: ["Camions 3 500–7 500 kg", "Remorque légère ≤ 750 kg"],
    },
    C1E: {
      title: "Camion moyen + remorque",
      short: "Ensemble C1 avec remorque > 750 kg (PTAC total ≤ 12 000 kg).",
      description:
        "Conduite d'ensembles moyens jusqu'à 12 tonnes : manœuvres avec remorque, arrimage et sécurité du chargement.",
      vehicles: ["Porteur cat. C1 + remorque > 750 kg (ensemble ≤ 12 000 kg)"],
    },
    C: {
      title: "Poids lourds",
      short: "Véhicules de transport de marchandises de plus de 3 500 kg.",
      description:
        "Réglementation des poids lourds, limitations de vitesse différenciées, masses et dimensions, temps de conduite et de repos.",
      vehicles: ["Véhicules > 3 500 kg, ≤ 8+1 places", "Remorque légère ≤ 750 kg"],
    },
    CE: {
      title: "Ensembles articulés (TIR)",
      short: "Camion catégorie C avec remorque ou semi-remorque > 750 kg.",
      description:
        "Conduite d'ensembles lourds : trajectoire en virage et rond-point, distances d'arrêt, stabilité au vent latéral et conduite sur autoroute.",
      vehicles: ["Camion cat. C + remorque / semi-remorque > 750 kg"],
    },
    D1: {
      title: "Minibus",
      short: "Transport de 9 à 16 passagers (longueur max. 8 mètres).",
      description:
        "Transport de voyageurs en minibus jusqu'à 16+1 places et 8 m maximum, avec règles d'arrêt et d'embarquement.",
      vehicles: ["Minibus 9–16 places assises (longueur ≤ 8 m)", "Remorque légère ≤ 750 kg"],
    },
    D1E: {
      title: "Minibus + remorque",
      short: "Minibus D1 avec remorque à bagages de plus de 750 kg.",
      description:
        "Transport de passagers avec remorque > 750 kg : freinage, gabarit et réglementation des temps de conduite.",
      vehicles: ["Minibus cat. D1 + remorque > 750 kg"],
    },
    D: {
      title: "Autobus et autocars",
      short: "Véhicules de transport de voyageurs de plus de 8 places.",
      description:
        "Sécurité des passagers, priorité aux arrêts de bus en agglomération, réglementation stricte sur la fatigue et l'alcoolémie.",
      vehicles: ["Autobus et autocars > 8+1 places", "Remorque légère ≤ 750 kg"],
    },
    DE: {
      title: "Autocar + remorque",
      short: "Autobus ou autocar catégorie D avec remorque > 750 kg.",
      description:
        "Conduite d'autocars avec remorque à bagages > 750 kg : accès aux gares routières, distances d'arrêt et normes européennes.",
      vehicles: ["Autocar / autobus cat. D + remorque > 750 kg"],
    },
  },
  en: {
    AM: {
      title: "Mopeds",
      short: "Two- or three-wheel mopeds and light quadricycles (≤ 45 km/h).",
      description:
        "Covers light vehicles up to 50 cm³ (or 4 kW electric) with focus on road signs, visibility and lane positioning.",
      vehicles: ["2- or 3-wheel mopeds (max 45 km/h)", "Light quadricycles (≤ 425 kg unladen)"],
    },
    A1: {
      title: "Light motorcycles",
      short: "Motorcycles up to 125 cm³ and 11 kW.",
      description:
        "For light motorcycles up to 125 cm³ (≤ 11 kW, ≤ 0.1 kW/kg) and motor tricycles up to 15 kW.",
      vehicles: ["Motorcycles ≤ 125 cm³, ≤ 11 kW", "Motor tricycles ≤ 15 kW"],
    },
    A2: {
      title: "Medium motorcycles",
      short: "Motorcycles with maximum power of 35 kW.",
      description:
        "Covers motorcycles up to 35 kW (power-to-weight ratio ≤ 0.2 kW/kg) and defensive riding principles.",
      vehicles: ["Motorcycles ≤ 35 kW (ratio ≤ 0.2 kW/kg)"],
    },
    A: {
      title: "Unrestricted motorcycles",
      short: "Motorcycles without power limit and tricycles > 15 kW.",
      description:
        "All motorcycles with or without sidecar and tricycles over 15 kW, including braking and cornering rules.",
      vehicles: ["Motorcycles of any power", "Motor tricycles > 15 kW"],
    },
    B1: {
      title: "Heavy quadricycles",
      short: "Quadricycles up to 450 kg (600 kg goods).",
      description: "Urban driving rules, junction priority and signalling for heavy motor quadricycles.",
      vehicles: ["Passenger quadricycles ≤ 450 kg", "Cargo quadricycles ≤ 600 kg"],
    },
    B: {
      title: "Passenger cars",
      short: "Vehicles up to 3,500 kg with up to 8 passenger seats.",
      description:
        "The most popular category: passenger cars and light vans ≤ 3,500 kg, including a light trailer up to 750 kg.",
      vehicles: [
        "Vehicles ≤ 3,500 kg and ≤ 8+1 seats",
        "Combination with trailer ≤ 750 kg (or total ≤ 3,500 kg)",
      ],
    },
    BE: {
      title: "Car + heavy trailer",
      short: "Category B vehicle with trailer between 750 and 3,500 kg.",
      description: "Coupling rules, load distribution, braking distances and speed limits for heavy trailers.",
      vehicles: ["Cat. B tractor vehicle + trailer ≤ 3,500 kg"],
    },
    C1: {
      title: "Medium trucks",
      short: "Goods vehicles between 3,500 kg and 7,500 kg.",
      description: "Intermediate freight transport between 3.5 and 7.5 tonnes plus light trailer up to 750 kg.",
      vehicles: ["Trucks 3,500–7,500 kg", "Light trailer ≤ 750 kg"],
    },
    C1E: {
      title: "Medium truck + trailer",
      short: "C1 vehicle + trailer > 750 kg (total ≤ 12,000 kg).",
      description: "Medium articulated or drawbar combinations up to 12 tonnes and load security.",
      vehicles: ["Cat. C1 truck + trailer > 750 kg (total ≤ 12,000 kg)"],
    },
    C: {
      title: "Heavy trucks",
      short: "Freight vehicles exceeding 3,500 kg.",
      description: "Heavy lorry speed limits, weight regulations, driving/rest hours and heavy vehicle marking.",
      vehicles: ["Vehicles > 3,500 kg, ≤ 8+1 seats", "Light trailer ≤ 750 kg"],
    },
    CE: {
      title: "Heavy combinations (TIR)",
      short: "Category C truck with trailer or semi-trailer > 750 kg.",
      description: "Heavy articulated trucks: cornering trajectory, stopping distance, crosswinds and motorways.",
      vehicles: ["Cat. C truck + trailer / semi-trailer > 750 kg"],
    },
    D1: {
      title: "Minibuses",
      short: "Passenger transport for 9–16 seats (max length 8 m).",
      description: "Commercial or private passenger transport up to 16+1 seats and boarding safety rules.",
      vehicles: ["Minibuses 9–16 seats (length ≤ 8 m)", "Light trailer ≤ 750 kg"],
    },
    D1E: {
      title: "Minibus + trailer",
      short: "D1 minibus with luggage trailer over 750 kg.",
      description: "Passenger minibus towing a trailer > 750 kg: braking, dimensions and driver hours.",
      vehicles: ["Cat. D1 minibus + trailer > 750 kg"],
    },
    D: {
      title: "Buses & coaches",
      short: "Passenger transport vehicles with more than 8 passenger seats.",
      description: "Passenger safety, bus-bay priority in urban areas and strict fatigue/alcohol standards.",
      vehicles: ["Buses & coaches > 8+1 seats", "Light trailer ≤ 750 kg"],
    },
    DE: {
      title: "Coach + trailer",
      short: "Category D bus or coach with trailer > 750 kg.",
      description: "Operating coaches with heavy luggage trailers: terminal manoeuvres and EU transport law.",
      vehicles: ["Cat. D bus / coach + trailer > 750 kg"],
    },
  },
  es: {
    AM: {
      title: "Ciclomotores",
      short: "Ciclomotores de 2 o 3 ruedas y cuadriciclos ligeros (≤ 45 km/h).",
      description:
        "Vehículos ligeros hasta 50 cm³ (o 4 kW eléctricos), con foco en señales, visibilidad y posición en la vía.",
      vehicles: ["Ciclomotores 2 o 3 ruedas (máx. 45 km/h)", "Cuadriciclos ligeros (≤ 425 kg)"],
    },
    A1: {
      title: "Motocicletas ligeras",
      short: "Motos de hasta 125 cm³ y 11 kW.",
      description: "Para motocicletas hasta 125 cm³ (≤ 11 kW) y triciclos a motor hasta 15 kW.",
      vehicles: ["Motos ≤ 125 cm³, ≤ 11 kW", "Triciclos ≤ 15 kW"],
    },
    A2: {
      title: "Motocicletas medias",
      short: "Motocicletas con potencia máxima de 35 kW.",
      description: "Cubre motos hasta 35 kW (relación ≤ 0,2 kW/kg) y técnicas de frenada y trazada.",
      vehicles: ["Motos ≤ 35 kW (relación ≤ 0,2 kW/kg)"],
    },
    A: {
      title: "Motocicletas sin límite",
      short: "Motocicletas de cualquier potencia y triciclos > 15 kW.",
      description: "Todas las motocicletas con o sin sidecar y triciclos > 15 kW, con conducción preventiva.",
      vehicles: ["Motos de cualquier potencia", "Triciclos > 15 kW"],
    },
    B1: {
      title: "Cuadriciclos pesados",
      short: "Cuadriciclos de hasta 450 kg (600 kg mercancías).",
      description: "Normas de tráfico urbano, prioridades en intersecciones y señalización.",
      vehicles: ["Cuadriciclos pasajeros ≤ 450 kg", "Cuadriciclos carga ≤ 600 kg"],
    },
    B: {
      title: "Turismos",
      short: "Vehículos hasta 3.500 kg y máximo 8 plazas de pasajeros.",
      description:
        "La categoría más habitual: turismos y furgonetas ligeras ≤ 3.500 kg, incluido remolque ligero ≤ 750 kg.",
      vehicles: ["Vehículos ≤ 3.500 kg y ≤ 8+1 plazas", "Con remolque ≤ 750 kg (o conjunto ≤ 3.500 kg)"],
    },
    BE: {
      title: "Turismo + remolque pesado",
      short: "Vehículo categoría B con remolque de 750 a 3.500 kg.",
      description: "Enganche, reparto de carga, distancia de frenado y límites de velocidad con remolque.",
      vehicles: ["Vehículo cat. B + remolque ≤ 3.500 kg"],
    },
    C1: {
      title: "Camiones medios",
      short: "Vehículos de mercancías entre 3.500 kg y 7.500 kg.",
      description: "Transporte de distribución entre 3,5 y 7,5 toneladas con remolque ligero ≤ 750 kg.",
      vehicles: ["Camiones 3.500–7.500 kg", "Remolque ligero ≤ 750 kg"],
    },
    C1E: {
      title: "Camión medio + remolque",
      short: "Conjunto C1 con remolque > 750 kg (total ≤ 12.000 kg).",
      description: "Conjuntos medios hasta 12 toneladas, maniobras y sujeción de la carga.",
      vehicles: ["Camión cat. C1 + remolque > 750 kg (≤ 12.000 kg)"],
    },
    C: {
      title: "Camiones pesados",
      short: "Vehículos de transporte de mercancías > 3.500 kg.",
      description: "Límites de velocidad, masas máximas, tiempos de conducción/descanso y señalización.",
      vehicles: ["Vehículos > 3.500 kg, ≤ 8+1 plazas", "Remolque ligero ≤ 750 kg"],
    },
    CE: {
      title: "Conjuntos pesados (TIR)",
      short: "Camión categoría C con remolque o semirremolque > 750 kg.",
      description: "Conducción de vehículos articulados: giros, glorietas, frenado y autopistas.",
      vehicles: ["Camión cat. C + remolque / semirremolque > 750 kg"],
    },
    D1: {
      title: "Microbuses",
      short: "Transporte de 9 a 16 pasajeros (longitud máx. 8 m).",
      description: "Microbuses de hasta 16+1 plazas y normas específicas de parada y embarque.",
      vehicles: ["Microbuses 9–16 plazas (≤ 8 m)", "Remolque ligero ≤ 750 kg"],
    },
    D1E: {
      title: "Microbús + remolque",
      short: "Microbús D1 con remolque de equipaje > 750 kg.",
      description: "Transporte de pasajeros con remolque > 750 kg: frenado, gálibo y tiempos.",
      vehicles: ["Microbús cat. D1 + remolque > 750 kg"],
    },
    D: {
      title: "Autobuses y autocares",
      short: "Vehículos de viajeros con más de 8 plazas.",
      description: "Seguridad de los pasajeros, prioridad en paradas urbanas y normativa estricta.",
      vehicles: ["Autobuses y autocares > 8+1 plazas", "Remolque ligero ≤ 750 kg"],
    },
    DE: {
      title: "Autocar + remolque",
      short: "Autobús o autocar categoría D con remolque > 750 kg.",
      description: "Autocares con remolque de equipajes > 750 kg, maniobras y legislación europea.",
      vehicles: ["Autobús / autocar cat. D + remolque > 750 kg"],
    },
  },
};

export function localizeCategory(cat: SeedCategory, locale: Locale): CatCopy {
  if (locale === "ro") {
    return {
      title: cat.name_ro.replace(/^Categoria [A-Z0-9]+ — /, ""),
      short: cat.short_ro,
      description: cat.description_ro,
      vehicles: cat.vehicles_ro,
    };
  }
  const hit = CATEGORY_TRANSLATIONS[locale][cat.code];
  if (hit) return hit;
  return {
    title: cat.name_ro.replace(/^Categoria [A-Z0-9]+ — /, ""),
    short: cat.short_ro,
    description: cat.description_ro,
    vehicles: cat.vehicles_ro,
  };
}

interface ChapterCopy {
  title: string;
  summary: string;
  keyPoints: string[];
}

const CHAPTER_TRANSLATIONS: Record<Exclude<Locale, "ro">, Record<string, ChapterCopy>> = {
  fr: {
    "semne-de-circulatie": {
      title: "Panneaux de signalisation et marquages au sol",
      summary: "Hiérarchie de la signalisation, catégories de panneaux et signification des marquages routiers.",
      keyPoints: [
        "Ordre de priorité : agents > feux et chantiers > panneaux > marquages > règles générales.",
        "Formes et couleurs : triangle rouge (danger), cercle rouge (interdiction), cercle bleu (obligation).",
        "La ligne continue simple ou double ne doit jamais être franchie ni chevauchée.",
      ],
    },
    prioritati: {
      title: "Règles de priorité et intersections",
      summary: "Priorité à droite, panneaux Stop / Cédez le passage, ronds-points et croisements.",
      keyPoints: [
        "À défaut de signalisation, la priorité revient au véhicule venant de droite.",
        "Dans un rond-point, les usagers déjà engagés sur l'anneau ont la priorité.",
        "Laisser la priorité aux véhicules prioritaires (gyrophare et sirène).",
      ],
    },
    viteza: {
      title: "Vitesse, visibilité et conditions météo",
      summary: "Limitations de vitesse par catégorie et adaptation de l'allure sous la pluie, le brouillard ou la neige.",
      keyPoints: [
        "Adapter toujours la vitesse à l'adhérence, au trafic et à la visibilité.",
        "Allumer les feux de croisement et de brouillard lorsque la visibilité diminue.",
        "Distances d'arrêt fortement augmentées sur chaussée mouillée ou verglacée.",
      ],
    },
    distante: {
      title: "Distances de sécurité, dépassement et arrêt",
      summary: "Évaluation de l'intervalle de sécurité, manœuvres de dépassement et zones d'arrêt interdit.",
      keyPoints: [
        "Maintenir au moins 2 secondes d'écart (et davantage par mauvais temps).",
        "Vérifier visibilité, angles morts et signalisation avant tout dépassement.",
        "Interdiction d'arrêt à proximité des passages piétons, virages et sommets de côte.",
      ],
    },
    autostrazi: {
      title: "Circulation sur autoroute et voies rapides",
      summary: "Insertion, choix de la voie, bande d'arrêt d'urgence et interdictions spécifiques.",
      keyPoints: [
        "Utiliser la voie d'accélération pour s'insérer sans gêner le trafic.",
        "Interdiction de faire demi-tour, reculer ou circuler sur la bande d'arrêt d'urgence.",
        "Signaler toute panne avec les feux de détresse et le gilet haute visibilité.",
      ],
    },
    "prim-ajutor": {
      title: "Premiers secours, écoconduite et obligations",
      summary: "Réaction en cas d'accident, protection de la zone, alerte des secours et règles légales.",
      keyPoints: [
        "Protéger la zone, alerter les secours (112) et secourir sans déplacer inutilement un blessé.",
        "Tolérance zéro pour l'alcool et les stupéfiants au volant.",
        "Documents obligatoires à bord et conduite préventive.",
      ],
    },
  },
  en: {
    "semne-de-circulatie": {
      title: "Road signs and lane markings",
      summary: "Hierarchy of traffic signals, sign categories and longitudinal/transverse road markings.",
      keyPoints: [
        "Priority order: police signals > temporary/traffic lights > signs > markings > general rules.",
        "Shapes: red triangle (warning), red circle (prohibition), blue circle (mandatory).",
        "Never cross or straddle a solid single or double centre line.",
      ],
    },
    prioritati: {
      title: "Right of way and intersections",
      summary: "Priority from the right, Stop / Give Way signs, roundabouts and pedestrian crossings.",
      keyPoints: [
        "At unmarked intersections, give way to vehicles approaching from the right.",
        "Traffic already inside a roundabout has right of way over entering vehicles.",
        "Always clear the path for emergency vehicles with active lights and sirens.",
      ],
    },
    viteza: {
      title: "Speed, visibility and weather conditions",
      summary: "Speed limits per vehicle class and adjusting speed in rain, fog or icy conditions.",
      keyPoints: [
        "Always adjust speed to road grip, traffic density and visibility distance.",
        "Use dipped headlights and fog lights when visibility drops.",
        "Braking distance increases sharply on wet, snowy or icy surfaces.",
      ],
    },
    distante: {
      title: "Safe distance, overtaking and stopping",
      summary: "Following intervals, safe overtaking steps and prohibited stopping/parking zones.",
      keyPoints: [
        "Keep at least a 2-second following gap in dry weather, more in rain.",
        "Check mirrors, blind spots and oncoming clearance before overtaking.",
        "Never stop near pedestrian crossings, blind bends or railway crossings.",
      ],
    },
    autostrazi: {
      title: "Motorway and expressway driving",
      summary: "Merging lanes, lane discipline, hard shoulder rules and motorway prohibitions.",
      keyPoints: [
        "Use the acceleration lane to match motorway speed smoothly.",
        "Never reverse, make a U-turn or drive on the emergency hard shoulder.",
        "In a breakdown, switch on hazard lights and wear a reflective vest.",
      ],
    },
    "prim-ajutor": {
      title: "First aid, defensive driving & legal duties",
      summary: "Accident response steps, calling emergency services and driver legal responsibilities.",
      keyPoints: [
        "Secure the scene, call 112 and assist without moving injured persons needlessly.",
        "Zero tolerance for alcohol or impairing substances while driving.",
        "Mandatory vehicle documents and defensive anticipation.",
      ],
    },
  },
  es: {
    "semne-de-circulatie": {
      title: "Señales de tráfico y marcas viales",
      summary: "Jerarquía de señalización, tipos de señales y significado de las marcas sobre la calzada.",
      keyPoints: [
        "Orden de prioridad: agentes > semáforos y obras > señales > marcas > normas generales.",
        "Formas: triángulo rojo (peligro), círculo rojo (prohibición), círculo azul (obligación).",
        "Nunca se debe franquear ni pisar una línea continua simple o doble.",
      ],
    },
    prioritati: {
      title: "Normas de prioridad e intersecciones",
      summary: "Prioridad a la derecha, Stop / Ceda el paso, glorietas y pasos de peatones.",
      keyPoints: [
        "Sin señalización, tiene preferencia el vehículo que se aproxima por la derecha.",
        "En una glorieta tienen prioridad los vehículos que ya circulan dentro.",
        "Facilitar el paso siempre a vehículos prioritarios en servicio de urgencia.",
      ],
    },
    viteza: {
      title: "Velocidad, visibilidad y condiciones meteorológicas",
      summary: "Límites de velocidad por categoría y adaptación con lluvia, niebla o hielo.",
      keyPoints: [
        "Adaptar la velocidad al estado del pavimento, tráfico y visibilidad.",
        "Encender luces de cruce o antiniebla cuando la visibilidad sea reducida.",
        "La distancia de frenado aumenta notablemente con calzada mojada o helada.",
      ],
    },
    distante: {
      title: "Distancia de seguridad, adelantamiento y parada",
      summary: "Intervalo de seguridad, maniobras de adelantamiento y zonas prohibidas.",
      keyPoints: [
        "Mantener al menos 2 segundos de separación en seco (más con lluvia).",
        "Comprobar visibilidad, ángulos muertos y señalizar antes de adelantar.",
        "Prohibido parar cerca de pasos de peatones, curvas o cambios de rasante.",
      ],
    },
    autostrazi: {
      title: "Circulación por autopistas y autovías",
      summary: "Incorporación, uso de carriles, arcén de emergencia y prohibiciones.",
      keyPoints: [
        "Usar el carril de aceleración para incorporarse con fluidez.",
        "Prohibido dar marcha atrás, cambiar de sentido o circular por el arcén.",
        "En caso de avería, encender luces de emergencia y usar chaleco reflectante.",
      ],
    },
    "prim-ajutor": {
      title: "Primeros auxilios, conducción preventiva y deberes",
      summary: "Actuación ante accidentes, aviso al 112 y obligaciones legales del conductor.",
      keyPoints: [
        "Proteger la zona, avisar al 112 y socorrer sin mover innecesariamente a heridos.",
        "Tolerancia cero con el alcohol y las drogas al volante.",
        "Documentación obligatoria y anticipación ante otros usuarios.",
      ],
    },
  },
};

export function localizeChapter(ch: SeedChapter, locale: Locale): ChapterCopy {
  if (locale === "ro") {
    return {
      title: ch.title_ro,
      summary: ch.summary_ro,
      keyPoints: ch.key_points_ro,
    };
  }
  const hit = CHAPTER_TRANSLATIONS[locale][ch.slug];
  if (hit) return hit;
  return {
    title: ch.title_ro,
    summary: ch.summary_ro,
    keyPoints: ch.key_points_ro,
  };
}
