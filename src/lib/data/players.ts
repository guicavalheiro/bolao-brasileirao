export type PlayerPosition = "GK" | "DF" | "MF" | "FW";

export type PlayerStatus = "confirmed" | "pre_list" | "not_announced";

export type Player = {
  id: string;
  name: string;

  team: string; // br ar fr

  position: PlayerPosition;

  age: number | null;

  status: PlayerStatus;
};

export const PLAYERS: Player[] = [
  // ======================
  // COREIA DO SUL
  // ======================

  {
    id: "kim_seunggyu",
    name: "Kim Seunggyu",
    team: "kr",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "song_bumkeun",
    name: "Song Bumkeun",
    team: "kr",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "jo_hyeonwoo",
    name: "Jo Hyeonwoo",
    team: "kr",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "kim_moonhwan",
    name: "Kim Moonhwan",
    team: "kr",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "kim_minjae",
    name: "Kim Min-jae",
    team: "kr",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "kim_taehyeon",
    name: "Kim Taehyeon",
    team: "kr",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "park_jinseob",
    name: "Park Jinseob",
    team: "kr",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "seol_youngwoo",
    name: "Seol Youngwoo",
    team: "kr",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "jens_castrop",
    name: "Jens Castrop",
    team: "kr",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "lee_kihyuk",
    name: "Lee Kihyuk",
    team: "kr",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "lee_taeseok",
    name: "Lee Taeseok",
    team: "kr",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "lee_hanbeom",
    name: "Lee Hanbeom",
    team: "kr",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "cho_yumin",
    name: "Cho Yumin",
    team: "kr",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "kim_jingyu",
    name: "Kim Jingyu",
    team: "kr",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "bae_junho",
    name: "Bae Junho",
    team: "kr",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "paik_seungho",
    name: "Paik Seungho",
    team: "kr",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "yang_hyunjun",
    name: "Yang Hyunjun",
    team: "kr",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "eom_jisung",
    name: "Eom Jisung",
    team: "kr",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "lee_kangin",
    name: "Lee Kang-in",
    team: "kr",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "lee_donggyeong",
    name: "Lee Donggyeong",
    team: "kr",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "lee_jaesung",
    name: "Lee Jaesung",
    team: "kr",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "hwang_inbeom",
    name: "Hwang Inbeom",
    team: "kr",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "hwang_heechan",
    name: "Hwang Heechan",
    team: "kr",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "son_heungmin",
    name: "Son Heung-min",
    team: "kr",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "oh_hyeongyu",
    name: "Oh Hyeongyu",
    team: "kr",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "cho_guesung",
    name: "Cho Gue-sung",
    team: "kr",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  // ======================
  // MÉXICO
  // ======================

  {
    id: "carlos_acevedo",
    name: "Carlos Acevedo",
    team: "mx",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "guillermo_ochoa",
    name: "Guillermo Ochoa",
    team: "mx",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "raul_rangel",
    name: "Raúl Rangel",
    team: "mx",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "cesar_montes",
    name: "César Montes",
    team: "mx",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  // atua como volante, mas foi listado na defesa
  {
    id: "edson_alvarez",
    name: "Edson Álvarez",
    team: "mx",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "israel_reyes",
    name: "Israel Reyes",
    team: "mx",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "jesus_gallardo",
    name: "Jesús Gallardo",
    team: "mx",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "johan_vasquez",
    name: "Johan Vásquez",
    team: "mx",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "jorge_sanchez",
    name: "Jorge Sánchez",
    team: "mx",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "mateo_chavez",
    name: "Mateo Chávez",
    team: "mx",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "alvaro_fidalgo",
    name: "Álvaro Fidalgo",
    team: "mx",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "brian_gutierrez",
    name: "Brian Gutiérrez",
    team: "mx",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "luis_romo",
    name: "Luis Romo",
    team: "mx",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  { id: "erik_lira", name: "Erik Lira", team: "mx", position: "MF", age: 25, status: "confirmed" },

  {
    id: "gilberto_mora",
    name: "Gilberto Mora",
    team: "mx",
    position: "MF",
    age: 16,
    status: "confirmed",
  },

  {
    id: "luis_chavez",
    name: "Luis Chávez",
    team: "mx",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "obed_vargas",
    name: "Obed Vargas",
    team: "mx",
    position: "MF",
    age: 20,
    status: "confirmed",
  },

  {
    id: "orbelin_pineda",
    name: "Orbelín Pineda",
    team: "mx",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "alexis_vega",
    name: "Alexis Vega",
    team: "mx",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "armando_gonzalez",
    name: "Armando González",
    team: "mx",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  {
    id: "cesar_huerta",
    name: "César Huerta",
    team: "mx",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "guillermo_martinez",
    name: "Guillermo Martínez",
    team: "mx",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "julian_quinones",
    name: "Julián Quiñones",
    team: "mx",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "raul_jimenez",
    name: "Raúl Jiménez",
    team: "mx",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "roberto_alvarado",
    name: "Roberto Alvarado",
    team: "mx",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "santiago_gimenez",
    name: "Santiago Giménez",
    team: "mx",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  // ======================
  // REPÚBLICA TCHECA
  // ======================

  {
    id: "lukas_hornicek",
    name: "Lukáš Horníček",
    team: "cz",
    position: "GK",
    age: 23,
    status: "confirmed",
  },
  {
    id: "matej_kovar",
    name: "Matěj Kovář",
    team: "cz",
    position: "GK",
    age: 25,
    status: "confirmed",
  },
  {
    id: "jindrich_stanek",
    name: "Jindřich Staněk",
    team: "cz",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "vladimir_coufal",
    name: "Vladimír Coufal",
    team: "cz",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "david_doudera",
    name: "David Douděra",
    team: "cz",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "tomas_holes",
    name: "Tomáš Holeš",
    team: "cz",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "robin_hranac",
    name: "Robin Hranáč",
    team: "cz",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "david_jurasek",
    name: "David Jurásek",
    team: "cz",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "stepan_chaloupek",
    name: "Štěpán Chaloupek",
    team: "cz",
    position: "DF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "ladislav_krejci",
    name: "Ladislav Krejčí",
    team: "cz",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "jaroslav_zeleny",
    name: "Jaroslav Zelený",
    team: "cz",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "david_zima",
    name: "David Zima",
    team: "cz",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "lukas_cerv",
    name: "Lukáš Červ",
    team: "cz",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "vladimir_darida",
    name: "Vladimír Darida",
    team: "cz",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "lukas_provod",
    name: "Lukáš Provod",
    team: "cz",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "michal_sadilek",
    name: "Michal Sadílek",
    team: "cz",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "hugo_sochurek",
    name: "Hugo Sochůrek",
    team: "cz",
    position: "MF",
    age: 19,
    status: "confirmed",
  },

  {
    id: "alexandr_sojka",
    name: "Alexandr Sojka",
    team: "cz",
    position: "MF",
    age: 20,
    status: "confirmed",
  },

  {
    id: "tomas_soucek",
    name: "Tomáš Souček",
    team: "cz",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "pavel_sulc",
    name: "Pavel Šulc",
    team: "cz",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "denis_visinsky",
    name: "Denis Višinský",
    team: "cz",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "adam_hlozek",
    name: "Adam Hložek",
    team: "cz",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  {
    id: "tomas_chory",
    name: "Tomáš Chorý",
    team: "cz",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "mojmir_chytil",
    name: "Mojmír Chytil",
    team: "cz",
    position: "FW",
    age: 26,
    status: "confirmed",
  },

  {
    id: "jan_kuchta",
    name: "Jan Kuchta",
    team: "cz",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "patrik_schick",
    name: "Patrik Schick",
    team: "cz",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  // ======================
  // AFRICA DO SUL
  // ======================

  {
    id: "ronwen_williams",
    name: "Ronwen Williams",
    team: "za",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "ricardo_goss",
    name: "Ricardo Goss",
    team: "za",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "sipho_chaine",
    name: "Sipho Chaine",
    team: "za",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "khuliso_mudau",
    name: "Khuliso Mudau",
    team: "za",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "nkosinathi_sibisi",
    name: "Nkosinathi Sibisi",
    team: "za",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  { id: "ime_okon", name: "Ime Okon", team: "za", position: "DF", age: 21, status: "confirmed" },

  {
    id: "khulumani_ndamane",
    name: "Khulumani Ndamane",
    team: "za",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "aubrey_modiba",
    name: "Aubrey Modiba",
    team: "za",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "samukelo_kabini",
    name: "Samukelo Kabini",
    team: "za",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "thabang_matuludi",
    name: "Thabang Matuludi",
    team: "za",
    position: "DF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "olwethu_makhanya",
    name: "Olwethu Makhanya",
    team: "za",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "kamogelo_sebelebele",
    name: "Kamogelo Sebelebele",
    team: "za",
    position: "DF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "bradley_cross",
    name: "Bradley Cross",
    team: "za",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "mbekezeli_mbokazi",
    name: "Mbekezeli Mbokazi",
    team: "za",
    position: "DF",
    age: 19,
    status: "confirmed",
  },

  {
    id: "teboho_mokoena",
    name: "Teboho Mokoena",
    team: "za",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "thalente_mbatha",
    name: "Thalente Mbatha",
    team: "za",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "sphephelo_sithole",
    name: "Sphephelo Sithole",
    team: "za",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "jayden_adams",
    name: "Jayden Adams",
    team: "za",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "oswin_appollis",
    name: "Oswin Appollis",
    team: "za",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "iqraam_rayners",
    name: "Iqraam Rayners",
    team: "za",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "tshepang_moremi",
    name: "Tshepang Moremi",
    team: "za",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  {
    id: "relebohile_mofokeng",
    name: "Relebohile Mofokeng",
    team: "za",
    position: "FW",
    age: 20,
    status: "confirmed",
  },

  {
    id: "evidence_makgopa",
    name: "Evidence Makgopa",
    team: "za",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "themba_zwane",
    name: "Themba Zwane",
    team: "za",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "lyle_foster",
    name: "Lyle Foster",
    team: "za",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  {
    id: "thapelo_maseko",
    name: "Thapelo Maseko",
    team: "za",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  // ======================
  // BÓSNIA
  // ======================

  {
    id: "nikola_vasilj",
    name: "Nikola Vasilj",
    team: "ba",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "martin_zlomislic",
    name: "Martin Zlomislic",
    team: "ba",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "osman_hadzikic",
    name: "Osman Hadzikic",
    team: "ba",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "kolasinac",
    name: "Kolasinac",
    team: "ba",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "amar_dedic",
    name: "Amar Dedic",
    team: "ba",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "nihad_mujakic",
    name: "Nihad Mujakic",
    team: "ba",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "nikola_katic",
    name: "Nikola Katic",
    team: "ba",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "tarik_muharemovic",
    name: "Tarik Muharemovic",
    team: "ba",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "stjepan_radeljic",
    name: "Stjepan Radeljic",
    team: "ba",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "dennis_hadzikadunic",
    name: "Dennis Hadzikadunic",
    team: "ba",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "nidal_celik",
    name: "Nidal Celik",
    team: "ba",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "amir_hadziahmetovic",
    name: "Amir Hadziahmetovic",
    team: "ba",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "ivan_sunjic",
    name: "Ivan Sunjic",
    team: "ba",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "ivan_basic",
    name: "Ivan Basic",
    team: "ba",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "dzenis_burnic",
    name: "Dzenis Burnic",
    team: "ba",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "ermin_mahmic",
    name: "Ermin Mahmic",
    team: "ba",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "benjamin_tahirovic",
    name: "Benjamin Tahirovic",
    team: "ba",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "amar_memic",
    name: "Amar Memic",
    team: "ba",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "armin_gigovic",
    name: "Armin Gigovic",
    team: "ba",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "kerim_alajbegovic",
    name: "Kerim Alajbegovic",
    team: "ba",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "esmir_bajraktarevic",
    name: "Esmir Bajraktarevic",
    team: "ba",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "ermedin_demirovic",
    name: "Ermedin Demirovic",
    team: "ba",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "jovo_lukic",
    name: "Jovo Lukic",
    team: "ba",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "samed_bazdar",
    name: "Samed Bazdar",
    team: "ba",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "haris_tabakovic",
    name: "Haris Tabakovic",
    team: "ba",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "edin_dzeko",
    name: "Edin Dzeko",
    team: "ba",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  // ======================
  // CANADÁ
  // ======================

  // ======================
  // CANADÁ
  // ======================

  {
    id: "dayne_st_clair",
    name: "Dayne St. Clair",
    team: "ca",
    position: "GK",
    age: 28,
    status: "confirmed",
  },
  {
    id: "maxim_crepeau",
    name: "Maxim Crépeau",
    team: "ca",
    position: "GK",
    age: 31,
    status: "confirmed",
  },
  {
    id: "owen_goodman",
    name: "Owen Goodman",
    team: "ca",
    position: "GK",
    age: 21,
    status: "confirmed",
  },

  {
    id: "alistair_johnston",
    name: "Alistair Johnston",
    team: "ca",
    position: "DF",
    age: 26,
    status: "confirmed",
  },
  {
    id: "derek_cornelius",
    name: "Derek Cornelius",
    team: "ca",
    position: "DF",
    age: 27,
    status: "confirmed",
  },
  {
    id: "richie_laryea",
    name: "Richie Laryea",
    team: "ca",
    position: "DF",
    age: 30,
    status: "confirmed",
  },

  {
    id: "kiko_sigur",
    name: "Kiko Sigur",
    team: "ca",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "joel_waterman",
    name: "Joel Waterman",
    team: "ca",
    position: "DF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "luc_de_fougerolles",
    name: "Luc de Fougerolles",
    team: "ca",
    position: "DF",
    age: 19,
    status: "confirmed",
  },

  {
    id: "moise_bombito",
    name: "Moise Bombito",
    team: "ca",
    position: "DF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "alfie_jones",
    name: "Alfie Jones",
    team: "ca",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "alphonso_davies",
    name: "Alphonso Davies",
    team: "ca",
    position: "DF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "stephen_eustaquio",
    name: "Stephen Eustáquio",
    team: "ca",
    position: "MF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "ismael_kone",
    name: "Ismaël Koné",
    team: "ca",
    position: "MF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "tajon_buchanan",
    name: "Tajon Buchanan",
    team: "ca",
    position: "MF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "mathieu_choiniere",
    name: "Mathieu Choinière",
    team: "ca",
    position: "MF",
    age: 26,
    status: "confirmed",
  },

  { id: "ali_ahmed", name: "Ali Ahmed", team: "ca", position: "MF", age: 24, status: "confirmed" },

  {
    id: "nathan_saliba",
    name: "Nathan Saliba",
    team: "ca",
    position: "MF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "liam_millar",
    name: "Liam Millar",
    team: "ca",
    position: "MF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "marcelo_flores",
    name: "Marcelo Flores",
    team: "ca",
    position: "MF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "jacob_shaffelburg",
    name: "Jacob Shaffelburg",
    team: "ca",
    position: "MF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "jonathan_osorio",
    name: "Jonathan Osorio",
    team: "ca",
    position: "MF",
    age: 33,
    status: "confirmed",
  },

  {
    id: "jonathan_david",
    name: "Jonathan David",
    team: "ca",
    position: "FW",
    age: 26,
    status: "confirmed",
  },

  {
    id: "cyle_larin",
    name: "Cyle Larin",
    team: "ca",
    position: "FW",
    age: 30,
    status: "confirmed",
  },

  {
    id: "tani_oluwaseyi",
    name: "Tani Oluwaseyi",
    team: "ca",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "promise_david",
    name: "Promise David",
    team: "ca",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  // ======================
  // CATAR
  // ======================

  {
    id: "shehab_el_leithy",
    name: "Shehab El-Leithy",
    team: "qa",
    position: "GK",
    age: 24,
    status: "confirmed",
  },
  {
    id: "salah_zakaria",
    name: "Salah Zakaria",
    team: "qa",
    position: "GK",
    age: 26,
    status: "confirmed",
  },
  {
    id: "meshaal_barsham",
    name: "Meshaal Barsham",
    team: "qa",
    position: "GK",
    age: 27,
    status: "confirmed",
  },
  {
    id: "mahmoud_abundi",
    name: "Mahmoud Abundi",
    team: "qa",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "boualem_khoukhi",
    name: "Boualem Khoukhi",
    team: "qa",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "pedro_miguel",
    name: "Pedro Miguel",
    team: "qa",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "sultan_al_buraik",
    name: "Sultan Al-Buraik",
    team: "qa",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "tarek_salman",
    name: "Tarek Salman",
    team: "qa",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "ahmed_al_janahi",
    name: "Ahmed Al-Janahi",
    team: "qa",
    position: "DF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "ahmed_alaa",
    name: "Ahmed Alaa",
    team: "qa",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "al_hashemi_al_hussain",
    name: "Al-Hashemi Al-Hussain",
    team: "qa",
    position: "DF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "ayoub_al_alawi",
    name: "Ayoub Al-Alawi",
    team: "qa",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "bassam_al_rawi",
    name: "Bassam Al-Rawi",
    team: "qa",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "rayan_al_ali",
    name: "Rayan Al-Ali",
    team: "qa",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "issa_laye",
    name: "Issa Laye",
    team: "qa",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "lucas_mendes",
    name: "Lucas Mendes",
    team: "qa",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  // normalmente atua como volante
  {
    id: "mohammed_waad",
    name: "Mohammed Waad",
    team: "qa",
    position: "MF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "niall_mason",
    name: "Niall Mason",
    team: "qa",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "humam_al_amin",
    name: "Humam Al-Amin",
    team: "qa",
    position: "DF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "youssef_abdulrazaq",
    name: "Youssef Abdulrazaq",
    team: "qa",
    position: "DF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "ahmed_fathi",
    name: "Ahmed Fathi",
    team: "qa",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "tahseen_mohammed",
    name: "Tahseen Mohammed",
    team: "qa",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "jassim_jaber",
    name: "Jassim Jaber",
    team: "qa",
    position: "MF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "hassan_al_haydos",
    name: "Hassan Al-Haydos",
    team: "qa",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "assim_madibo",
    name: "Assim Madibo",
    team: "qa",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "abdulaziz_hatem",
    name: "Abdulaziz Hatem",
    team: "qa",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "karim_boudiaf",
    name: "Karim Boudiaf",
    team: "qa",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "mohammed_manaei",
    name: "Mohammed Manaei",
    team: "qa",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "edmilson_junior",
    name: "Edmilson Junior",
    team: "qa",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "akram_afif",
    name: "Akram Afif",
    team: "qa",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "almoez_ali",
    name: "Almoez Ali",
    team: "qa",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "sebastian_soria",
    name: "Sebastián Soria",
    team: "qa",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "mubarak_shannan",
    name: "Mubarak Shannan",
    team: "qa",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "mohammed_muntari",
    name: "Mohammed Muntari",
    team: "qa",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  // ======================
  // SUÍÇA
  // ======================

  {
    id: "marvin_keller",
    name: "Marvin Keller",
    team: "ch",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "gregor_kobel",
    name: "Gregor Kobel",
    team: "ch",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "yvon_mvogo",
    name: "Yvon Mvogo",
    team: "ch",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "manuel_akanji",
    name: "Manuel Akanji",
    team: "ch",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "aurele_amenda",
    name: "Aurele Amenda",
    team: "ch",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "eray_comert",
    name: "Eray Comert",
    team: "ch",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "nico_elvedi",
    name: "Nico Elvedi",
    team: "ch",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "luca_jaquez",
    name: "Luca Jaquez",
    team: "ch",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "miro_muheim",
    name: "Miro Muheim",
    team: "ch",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "ricardo_rodriguez",
    name: "Ricardo Rodriguez",
    team: "ch",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "silvan_widmer",
    name: "Silvan Widmer",
    team: "ch",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "michel_aebischer",
    name: "Michel Aebischer",
    team: "ch",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "christian_fassnacht",
    name: "Christian Fassnacht",
    team: "ch",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "remo_freuler",
    name: "Remo Freuler",
    team: "ch",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "ardon_jashari",
    name: "Ardon Jashari",
    team: "ch",
    position: "MF",
    age: 22,
    status: "confirmed",
  },
  {
    id: "johan_manzambi",
    name: "Johan Manzambi",
    team: "ch",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "fabian_rieder",
    name: "Fabian Rieder",
    team: "ch",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "djibril_sow",
    name: "Djibril Sow",
    team: "ch",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "ruben_vargas",
    name: "Ruben Vargas",
    team: "ch",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "granit_xhaka",
    name: "Granit Xhaka",
    team: "ch",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "denis_zakaria",
    name: "Denis Zakaria",
    team: "ch",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "zeki_amdouni",
    name: "Zeki Amdouni",
    team: "ch",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "breel_embolo",
    name: "Breel Embolo",
    team: "ch",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "cedric_itten",
    name: "Cedric Itten",
    team: "ch",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "dan_ndoye",
    name: "Dan Ndoye",
    team: "ch",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "noah_okafor",
    name: "Noah Okafor",
    team: "ch",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  // ======================
  // BRASIL
  // ======================

  {
    id: "alisson",
    name: "Alisson",
    team: "br",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "ederson",
    name: "Ederson",
    team: "br",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "weverton",
    name: "Weverton",
    team: "br",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "alex_sandro",
    name: "Alex Sandro",
    team: "br",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "bremer",
    name: "Bremer",
    team: "br",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "danilo",
    name: "Danilo",
    team: "br",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "douglas_santos",
    name: "Douglas Santos",
    team: "br",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "gabriel_magalhaes",
    name: "Gabriel Magalhães",
    team: "br",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "ibanez",
    name: "Ibañez",
    team: "br",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "leo_pereira",
    name: "Léo Pereira",
    team: "br",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "marquinhos",
    name: "Marquinhos",
    team: "br",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "wesley",
    name: "Wesley",
    team: "br",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "bruno_guimaraes",
    name: "Bruno Guimarães",
    team: "br",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "casemiro",
    name: "Casemiro",
    team: "br",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "danilo_santos",
    name: "Danilo Santos",
    team: "br",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "fabinho",
    name: "Fabinho",
    team: "br",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "lucas_paqueta",
    name: "Lucas Paquetá",
    team: "br",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "endrick",
    name: "Endrick",
    team: "br",
    position: "FW",
    age: 19,
    status: "confirmed",
  },
  {
    id: "gabriel_martinelli",
    name: "Gabriel Martinelli",
    team: "br",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "igor_thiago",
    name: "Igor Thiago",
    team: "br",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "luiz_henrique",
    name: "Luiz Henrique",
    team: "br",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "matheus_cunha",
    name: "Matheus Cunha",
    team: "br",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "neymar",
    name: "Neymar",
    team: "br",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "raphinha",
    name: "Raphinha",
    team: "br",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "rayan",
    name: "Rayan",
    team: "br",
    position: "FW",
    age: 19,
    status: "confirmed",
  },
  {
    id: "vini_jr",
    name: "Vinícius Jr.",
    team: "br",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  // ======================
  // ESCÓCIA
  // ======================

  {
    id: "craig_gordon",
    name: "Craig Gordon",
    team: "sct",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "angus_gunn",
    name: "Angus Gunn",
    team: "sct",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "liam_kelly",
    name: "Liam Kelly",
    team: "sct",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "grant_hanley",
    name: "Grant Hanley",
    team: "sct",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "jack_hendry",
    name: "Jack Hendry",
    team: "sct",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "aaron_hickey",
    name: "Aaron Hickey",
    team: "sct",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "dom_hyam",
    name: "Dom Hyam",
    team: "sct",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "scott_mckenna",
    name: "Scott McKenna",
    team: "sct",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "nathan_patterson",
    name: "Nathan Patterson",
    team: "sct",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "anthony_ralston",
    name: "Anthony Ralston",
    team: "sct",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "andy_robertson",
    name: "Andy Robertson",
    team: "sct",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "john_souttar",
    name: "John Souttar",
    team: "sct",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "kieran_tierney",
    name: "Kieran Tierney",
    team: "sct",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "ryan_christie",
    name: "Ryan Christie",
    team: "sct",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "findlay_curtis",
    name: "Findlay Curtis",
    team: "sct",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "ben_gannon_doak",
    name: "Ben Gannon-Doak",
    team: "sct",
    position: "MF",
    age: 19,
    status: "confirmed",
  },

  {
    id: "lewis_ferguson",
    name: "Lewis Ferguson",
    team: "sct",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "billy_gilmour",
    name: "Billy Gilmour",
    team: "sct",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "john_mcginn",
    name: "John McGinn",
    team: "sct",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "kenny_mclean",
    name: "Kenny McLean",
    team: "sct",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "scott_mctominay",
    name: "Scott McTominay",
    team: "sct",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "che_adams",
    name: "Ché Adams",
    team: "sct",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "lyndon_dykes",
    name: "Lyndon Dykes",
    team: "sct",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "george_hirst",
    name: "George Hirst",
    team: "sct",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "lawrence_shankland",
    name: "Lawrence Shankland",
    team: "sct",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "ross_stewart",
    name: "Ross Stewart",
    team: "sct",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  // ======================
  // HAITI
  // ======================

  {
    id: "johnny_placide",
    name: "Johnny Placide",
    team: "ht",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "alexandre_pierre",
    name: "Alexandre Pierre",
    team: "ht",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "josue_duverger",
    name: "Josué Duverger",
    team: "ht",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "carlens_arcus",
    name: "Carlens Arcus",
    team: "ht",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "wilguens_pauguain",
    name: "Wilguens Pauguain",
    team: "ht",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "duke_lacroix",
    name: "Duke Lacroix",
    team: "ht",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "martin_experience",
    name: "Martin Experience",
    team: "ht",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "jk_duverne",
    name: "JK Duverne",
    team: "ht",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "ricardo_ade",
    name: "Ricardo Ade",
    team: "ht",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "hannes_delcroix",
    name: "Hannes Delcroix",
    team: "ht",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "keeto_thermoncy",
    name: "Keeto Thermoncy",
    team: "ht",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "leverton_pierre",
    name: "Leverton Pierre",
    team: "ht",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "carl_fred_sainthe",
    name: "Carl-Fred Sainthe",
    team: "ht",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "jean_jacques_danley",
    name: "Jean-Jacques Danley",
    team: "ht",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "jeanricner_bellegarde",
    name: "Jeanricner Bellegarde",
    team: "ht",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "pierre_woodenski",
    name: "Pierre Woodenski",
    team: "ht",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "dominique_simon",
    name: "Dominique Simon",
    team: "ht",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "louicius_deedson",
    name: "Louicius Deedson",
    team: "ht",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "ruben_providence",
    name: "Ruben Providence",
    team: "ht",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "josue_casimir",
    name: "Josué Casimir",
    team: "ht",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "derrick_etienne",
    name: "Derrick Etienne",
    team: "ht",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "wilson_isidor",
    name: "Wilson Isidor",
    team: "ht",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "duckens_nazon",
    name: "Duckens Nazon",
    team: "ht",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "frantzdy_pierrot",
    name: "Frantzdy Pierrot",
    team: "ht",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "yassin_fortune",
    name: "Yassin Fortune",
    team: "ht",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "lenny_joseph",
    name: "Lenny Joseph",
    team: "ht",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  // ======================
  // MARROCOS
  // ======================

  {
    id: "yassine_bounou",
    name: "Yassine Bounou",
    team: "ma",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "munir_el_kajoui",
    name: "Munir El Kajoui",
    team: "ma",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "ahmed_reda_tagnaouti",
    name: "Ahmed Reda Tagnaouti",
    team: "ma",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "achraf_hakimi",
    name: "Achraf Hakimi",
    team: "ma",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "noussair_mazraoui",
    name: "Noussair Mazraoui",
    team: "ma",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "anass_salah_eddine",
    name: "Anass Salah-Eddine",
    team: "ma",
    position: "DF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "youssef_belammari",
    name: "Youssef Belammari",
    team: "ma",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "nayef_aguerd",
    name: "Nayef Aguerd",
    team: "ma",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "issa_diop",
    name: "Issa Diop",
    team: "ma",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "chadi_riad",
    name: "Chadi Riad",
    team: "ma",
    position: "DF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "redouane_halhal",
    name: "Redouane Halhal",
    team: "ma",
    position: "DF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "zakaria_el_ouahdi",
    name: "Zakaria El Ouahdi",
    team: "ma",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "azzedine_ounahi",
    name: "Azzedine Ounahi",
    team: "ma",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "neil_el_aynaoui",
    name: "Neil El Aynaoui",
    team: "ma",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "sofyan_amrabat",
    name: "Sofyan Amrabat",
    team: "ma",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "ayoub_bouaddi",
    name: "Ayoub Bouaddi",
    team: "ma",
    position: "MF",
    age: 18,
    status: "confirmed",
  },

  {
    id: "samir_el_mourabet",
    name: "Samir El Mourabet",
    team: "ma",
    position: "MF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "bilal_el_khannouss",
    name: "Bilal El Khannouss",
    team: "ma",
    position: "MF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "ismael_saibari",
    name: "Ismaël Saibari",
    team: "ma",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "brahim_diaz",
    name: "Brahim Díaz",
    team: "ma",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "abdessamad_ezzalzouli",
    name: "Abdessamad Ezzalzouli",
    team: "ma",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  {
    id: "yassine_bessime",
    name: "Yassine Bessime",
    team: "ma",
    position: "FW",
    age: 20,
    status: "confirmed",
  },

  {
    id: "chemsdine_talbi",
    name: "Chemsdine Talbi",
    team: "ma",
    position: "FW",
    age: 20,
    status: "confirmed",
  },

  {
    id: "soufiane_rahimi",
    name: "Soufiane Rahimi",
    team: "ma",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "ayoub_el_kaabi",
    name: "Ayoub El Kaabi",
    team: "ma",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "ayoube_amahount",
    name: "Ayoube Amahount",
    team: "ma",
    position: "FW",
    age: 20,
    status: "confirmed",
  },

  // ======================
  // AUSTRÁLIA
  // ======================

  {
    id: "patrick_beach",
    name: "Patrick Beach",
    team: "au",
    position: "GK",
    age: 22,
    status: "confirmed",
  },
  {
    id: "paul_izzo",
    name: "Paul Izzo",
    team: "au",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "maty_ryan",
    name: "Maty Ryan",
    team: "au",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "aziz_behich",
    name: "Aziz Behich",
    team: "au",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "jordan_bos",
    name: "Jordan Bos",
    team: "au",
    position: "DF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "cameron_burgess",
    name: "Cameron Burgess",
    team: "au",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "alessandro_circati",
    name: "Alessandro Circati",
    team: "au",
    position: "DF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "milos_degenek",
    name: "Milos Degenek",
    team: "au",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "jason_geria",
    name: "Jason Geria",
    team: "au",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "lucas_herrington",
    name: "Lucas Herrington",
    team: "au",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "jacob_italiano",
    name: "Jacob Italiano",
    team: "au",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "harry_souttar",
    name: "Harry Souttar",
    team: "au",
    position: "DF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "kai_trewin",
    name: "Kai Trewin",
    team: "au",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "cameron_devlin",
    name: "Cameron Devlin",
    team: "au",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "ajdin_hrustic",
    name: "Ajdin Hrustic",
    team: "au",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "jackson_irvine",
    name: "Jackson Irvine",
    team: "au",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "connor_metcalfe",
    name: "Connor Metcalfe",
    team: "au",
    position: "MF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "paul_okon_engstler",
    name: "Paul Okon-Engstler",
    team: "au",
    position: "MF",
    age: 20,
    status: "confirmed",
  },

  {
    id: "aiden_oneill",
    name: "Aiden O'Neill",
    team: "au",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "nestory_irankunda",
    name: "Nestory Irankunda",
    team: "au",
    position: "FW",
    age: 20,
    status: "confirmed",
  },

  {
    id: "mathew_leckie",
    name: "Mathew Leckie",
    team: "au",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "awer_mabil",
    name: "Awer Mabil",
    team: "au",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "mohamed_toure",
    name: "Mohamed Toure",
    team: "au",
    position: "FW",
    age: 21,
    status: "confirmed",
  },

  {
    id: "nishan_velupillay",
    name: "Nishan Velupillay",
    team: "au",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  {
    id: "cristian_volpato",
    name: "Cristian Volpato",
    team: "au",
    position: "FW",
    age: 21,
    status: "confirmed",
  },

  {
    id: "tete_yengi",
    name: "Tete Yengi",
    team: "au",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  // ======================
  // ESTADOS UNIDOS
  // ======================

  {
    id: "chris_brady",
    name: "Chris Brady",
    team: "us",
    position: "GK",
    age: 21,
    status: "confirmed",
  },
  {
    id: "matt_freese",
    name: "Matt Freese",
    team: "us",
    position: "GK",
    age: 26,
    status: "confirmed",
  },
  {
    id: "matt_turner",
    name: "Matt Turner",
    team: "us",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "max_arfsten",
    name: "Max Arfsten",
    team: "us",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "sergino_dest",
    name: "Sergiño Dest",
    team: "us",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "alex_freeman",
    name: "Alex Freeman",
    team: "us",
    position: "DF",
    age: 20,
    status: "confirmed",
  },

  {
    id: "mark_mckenzie",
    name: "Mark McKenzie",
    team: "us",
    position: "DF",
    age: 26,
    status: "confirmed",
  },

  { id: "tim_ream", name: "Tim Ream", team: "us", position: "DF", age: null, status: "confirmed" },

  {
    id: "chris_richards",
    name: "Chris Richards",
    team: "us",
    position: "DF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "antonee_robinson",
    name: "Antonee Robinson",
    team: "us",
    position: "DF",
    age: 28,
    status: "confirmed",
  },

  {
    id: "miles_robinson",
    name: "Miles Robinson",
    team: "us",
    position: "DF",
    age: 28,
    status: "confirmed",
  },

  {
    id: "joe_scally",
    name: "Joe Scally",
    team: "us",
    position: "DF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "auston_trusty",
    name: "Auston Trusty",
    team: "us",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "tyler_adams",
    name: "Tyler Adams",
    team: "us",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "sebastian_berhalter",
    name: "Sebastian Berhalter",
    team: "us",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "weston_mckennie",
    name: "Weston McKennie",
    team: "us",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "cristian_roldan",
    name: "Cristian Roldan",
    team: "us",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "folarin_balogun",
    name: "Folarin Balogun",
    team: "us",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "ricardo_pepi",
    name: "Ricardo Pepi",
    team: "us",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  {
    id: "haji_wright",
    name: "Haji Wright",
    team: "us",
    position: "FW",
    age: 27,
    status: "confirmed",
  },

  {
    id: "brenden_aaronson",
    name: "Brenden Aaronson",
    team: "us",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "christian_pulisic",
    name: "Christian Pulisic",
    team: "us",
    position: "FW",
    age: 27,
    status: "confirmed",
  },

  { id: "gio_reyna", name: "Gio Reyna", team: "us", position: "FW", age: 23, status: "confirmed" },

  {
    id: "malik_tillman",
    name: "Malik Tillman",
    team: "us",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  { id: "tim_weah", name: "Tim Weah", team: "us", position: "FW", age: 26, status: "confirmed" },

  {
    id: "alejandro_zendejas",
    name: "Alejandro Zendejas",
    team: "us",
    position: "FW",
    age: 27,
    status: "confirmed",
  },

  // ======================
  // PARAGUAI
  // ======================

  {
    id: "gaston_olveira",
    name: "Gastón Olveira",
    team: "py",
    position: "GK",
    age: 32,
    status: "confirmed",
  },
  {
    id: "roberto_jr_fernandez",
    name: "Roberto Jr. Fernández",
    team: "py",
    position: "GK",
    age: 37,
    status: "confirmed",
  },
  {
    id: "orlando_gill",
    name: "Orlando Gill",
    team: "py",
    position: "GK",
    age: 24,
    status: "confirmed",
  },

  {
    id: "juan_caceres",
    name: "Juan Cáceres",
    team: "py",
    position: "DF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "junior_alonso",
    name: "Junior Alonso",
    team: "py",
    position: "DF",
    age: 32,
    status: "confirmed",
  },

  {
    id: "alexandro_maidana",
    name: "Alexandro Maidana",
    team: "py",
    position: "DF",
    age: 20,
    status: "confirmed",
  },

  {
    id: "gustavo_gomez",
    name: "Gustavo Gómez",
    team: "py",
    position: "DF",
    age: 32,
    status: "confirmed",
  },

  {
    id: "fabian_balbuena",
    name: "Fabián Balbuena",
    team: "py",
    position: "DF",
    age: 34,
    status: "confirmed",
  },

  {
    id: "gustavo_velazquez",
    name: "Gustavo Velázquez",
    team: "py",
    position: "DF",
    age: 34,
    status: "confirmed",
  },

  {
    id: "omar_alderete",
    name: "Omar Alderete",
    team: "py",
    position: "DF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "jose_canale",
    name: "José Canale",
    team: "py",
    position: "DF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "andres_cubas",
    name: "Andrés Cubas",
    team: "py",
    position: "MF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "diego_gomez",
    name: "Diego Gómez",
    team: "py",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "matias_galarza",
    name: "Matías Galarza",
    team: "py",
    position: "MF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "damian_bobadilla",
    name: "Damián Bobadilla",
    team: "py",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "braian_ojeda",
    name: "Braian Ojeda",
    team: "py",
    position: "MF",
    age: 25,
    status: "confirmed",
  },

  { id: "mauricio", name: "Mauricio", team: "py", position: "MF", age: null, status: "confirmed" },

  {
    id: "julio_enciso",
    name: "Julio Enciso",
    team: "py",
    position: "FW",
    age: 21,
    status: "confirmed",
  },

  {
    id: "alejandro_romero_gamarra",
    name: "Alejandro Romero Gamarra",
    team: "py",
    position: "FW",
    age: 30,
    status: "confirmed",
  },

  {
    id: "miguel_almiron",
    name: "Miguel Almirón",
    team: "py",
    position: "FW",
    age: 31,
    status: "confirmed",
  },

  {
    id: "gustavo_caballero",
    name: "Gustavo Caballero",
    team: "py",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  {
    id: "ramon_sosa",
    name: "Ramón Sosa",
    team: "py",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "antonio_sanabria",
    name: "Antonio Sanabria",
    team: "py",
    position: "FW",
    age: 29,
    status: "confirmed",
  },

  {
    id: "gabriel_avalos",
    name: "Gabriel Ávalos",
    team: "py",
    position: "FW",
    age: 34,
    status: "confirmed",
  },

  { id: "alex_arce", name: "Alex Arce", team: "py", position: "FW", age: 30, status: "confirmed" },

  {
    id: "isidro_pitta",
    name: "Isidro Pitta",
    team: "py",
    position: "FW",
    age: 26,
    status: "confirmed",
  },

  // ======================
  // TURQUIA
  // ======================

  {
    id: "altay_bayindir",
    name: "Altay Bayındır",
    team: "tr",
    position: "GK",
    age: 27,
    status: "confirmed",
  },
  {
    id: "mert_gunok",
    name: "Mert Günok",
    team: "tr",
    position: "GK",
    age: 36,
    status: "confirmed",
  },
  {
    id: "ugurcan_cakir",
    name: "Uğurcan Çakır",
    team: "tr",
    position: "GK",
    age: 29,
    status: "confirmed",
  },

  {
    id: "abdulkerim_bardakci",
    name: "Abdülkerim Bardakcı",
    team: "tr",
    position: "DF",
    age: 31,
    status: "confirmed",
  },

  {
    id: "caglar_soyuncu",
    name: "Çağlar Söyüncü",
    team: "tr",
    position: "DF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "eren_elmali",
    name: "Eren Elmalı",
    team: "tr",
    position: "DF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "ferdi_kadioglu",
    name: "Ferdi Kadıoğlu",
    team: "tr",
    position: "DF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "merih_demiral",
    name: "Merih Demiral",
    team: "tr",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "mert_muldur",
    name: "Mert Müldür",
    team: "tr",
    position: "DF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "ozan_kabak",
    name: "Ozan Kabak",
    team: "tr",
    position: "DF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "samet_akaydin",
    name: "Samet Akaydın",
    team: "tr",
    position: "DF",
    age: 31,
    status: "confirmed",
  },

  {
    id: "zeki_celik",
    name: "Zeki Çelik",
    team: "tr",
    position: "DF",
    age: 28,
    status: "confirmed",
  },

  {
    id: "hakan_calhanoglu",
    name: "Hakan Çalhanoğlu",
    team: "tr",
    position: "MF",
    age: 31,
    status: "confirmed",
  },

  {
    id: "ismail_yuksek",
    name: "İsmail Yüksek",
    team: "tr",
    position: "MF",
    age: 26,
    status: "confirmed",
  },

  // normalmente atua como zagueiro/volante
  {
    id: "kaan_ayhan",
    name: "Kaan Ayhan",
    team: "tr",
    position: "MF",
    age: 30,
    status: "confirmed",
  },

  {
    id: "orkun_kokcu",
    name: "Orkun Kökçü",
    team: "tr",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "salih_ozcan",
    name: "Salih Özcan",
    team: "tr",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "arda_guler",
    name: "Arda Güler",
    team: "tr",
    position: "FW",
    age: 21,
    status: "confirmed",
  },

  {
    id: "baris_alper_yilmaz",
    name: "Barış Alper Yılmaz",
    team: "tr",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  { id: "can_uzun", name: "Can Uzun", team: "tr", position: "FW", age: 19, status: "confirmed" },

  { id: "deniz_gul", name: "Deniz Gül", team: "tr", position: "FW", age: 21, status: "confirmed" },

  {
    id: "irfan_can_kahveci",
    name: "İrfan Can Kahveci",
    team: "tr",
    position: "FW",
    age: 30,
    status: "confirmed",
  },

  {
    id: "kenan_yildiz",
    name: "Kenan Yıldız",
    team: "tr",
    position: "FW",
    age: 20,
    status: "confirmed",
  },

  {
    id: "kerem_akturkoglu",
    name: "Kerem Aktürkoğlu",
    team: "tr",
    position: "FW",
    age: 26,
    status: "confirmed",
  },

  {
    id: "oguz_aydin",
    name: "Oğuz Aydın",
    team: "tr",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  {
    id: "yunus_akgun",
    name: "Yunus Akgün",
    team: "tr",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  // ======================
  // ALEMANHA
  // ======================

  {
    id: "oliver_baumann",
    name: "Oliver Baumann",
    team: "de",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "manuel_neuer",
    name: "Manuel Neuer",
    team: "de",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "alexander_nubel",
    name: "Alexander Nubel",
    team: "de",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "waldemar_anton",
    name: "Waldemar Anton",
    team: "de",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "nathaniel_brown",
    name: "Nathaniel Brown",
    team: "de",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "pascal_gross",
    name: "Pascal Grob",
    team: "de",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "joshua_kimmich",
    name: "Joshua Kimmich",
    team: "de",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "felix_nmecha",
    name: "Felix Nmecha",
    team: "de",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "aleksandar_pavlovic",
    name: "Aleksandar Pavlovic",
    team: "de",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "david_raum",
    name: "David Raum",
    team: "de",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "antonio_rudiger",
    name: "Antonio Rudiger",
    team: "de",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "nico_schlotterbeck",
    name: "Nico Schlotterbeck",
    team: "de",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "angelo_stiller",
    name: "Angelo Stiller",
    team: "de",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "jonathan_tah",
    name: "Jonathan Tah",
    team: "de",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "malick_thiaw",
    name: "Malick Thiaw",
    team: "de",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  // Meias / Atacantes

  {
    id: "nadiem_amiri",
    name: "Nadiem Amiri",
    team: "de",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "leon_goretzka",
    name: "Leon Goretzka",
    team: "de",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "jamal_musiala",
    name: "Jamal Musiala",
    team: "de",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "florian_wirtz",
    name: "Florian Wirtz",
    team: "de",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "leroy_sane",
    name: "Leroy Sané",
    team: "de",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "kai_havertz",
    name: "Kai Havertz",
    team: "de",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "maximilian_beier",
    name: "Maximilian Beier",
    team: "de",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  {
    id: "lennart_karl",
    name: "Lennart Karl",
    team: "de",
    position: "FW",
    age: 17,
    status: "confirmed",
  },

  {
    id: "jamie_leweling",
    name: "Jamie Leweling",
    team: "de",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "deniz_undav",
    name: "Deniz Undav",
    team: "de",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "nick_woltemade",
    name: "Nick Woltemade",
    team: "de",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  // ======================
  // COSTA DO MARFIM
  // ======================

  {
    id: "yahia_fofana",
    name: "Yahia Fofana",
    team: "ci",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "mohamed_kone",
    name: "Mohamed Koné",
    team: "ci",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "alban_lafont",
    name: "Alban Lafont",
    team: "ci",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "emmanuel_agbadou",
    name: "Emmanuel Agbadou",
    team: "ci",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "clement_akpa",
    name: "Clement Akpa",
    team: "ci",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "ousmane_diomande",
    name: "Ousmane Diomande",
    team: "ci",
    position: "DF",
    age: 21,
    status: "confirmed",
  },
  {
    id: "guela_doue",
    name: "Guela Doue",
    team: "ci",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "ghislain_konan",
    name: "Ghislain Konan",
    team: "ci",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "odilon_kossounou",
    name: "Odilon Kossounou",
    team: "ci",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "evan_ndicka",
    name: "Evan Ndicka",
    team: "ci",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "wilfried_singo",
    name: "Wilfried Singo",
    team: "ci",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "seko_fofana",
    name: "Seko Fofana",
    team: "ci",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "parfait_guiagon",
    name: "Parfait Guiagon",
    team: "ci",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "christ_inao_dulai",
    name: "Christ Inao Dulai",
    team: "ci",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "franck_kessie",
    name: "Franck Kessié",
    team: "ci",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "ibrahim_sangare",
    name: "Ibrahim Sangare",
    team: "ci",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "jean_mickael_seri",
    name: "Jean-Mickael Seri",
    team: "ci",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "simon_adingra",
    name: "Simon Adingra",
    team: "ci",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  {
    id: "ange_voan_bonny",
    name: "Ange-voan Bonny",
    team: "ci",
    position: "FW",
    age: 21,
    status: "confirmed",
  },

  {
    id: "amad_diallo",
    name: "Amad Diallo",
    team: "ci",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  {
    id: "oumar_diakite",
    name: "Oumar Diakité",
    team: "ci",
    position: "FW",
    age: 21,
    status: "confirmed",
  },

  {
    id: "van_diomande",
    name: "Van Diomande",
    team: "ci",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "evann_guessand",
    name: "Evann Guessand",
    team: "ci",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "nicolas_pepe",
    name: "Nicolas Pépé",
    team: "ci",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "bazoumana_toure",
    name: "Bazoumana Touré",
    team: "ci",
    position: "FW",
    age: 19,
    status: "confirmed",
  },

  {
    id: "elye_wahi",
    name: "Elye Wahi",
    team: "ci",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  // ======================
  // CURAÇAO
  // ======================

  {
    id: "tyrick_bodak",
    name: "Tyrick Bodak",
    team: "cw",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "trevor_doornbusch",
    name: "Trevor Doornbusch",
    team: "cw",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "eloy_room",
    name: "Eloy Room",
    team: "cw",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "riechedly_bazoer",
    name: "Riechedly Bazoer",
    team: "cw",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "joshua_brenet",
    name: "Joshua Brenet",
    team: "cw",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "sherel_floranus",
    name: "Sherel Floranus",
    team: "cw",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "deveron_fonville",
    name: "Deveron Fonville",
    team: "cw",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "jurien_gaari",
    name: "Juriën Gaari",
    team: "cw",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "armando_obispo",
    name: "Armando Obispo",
    team: "cw",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "shurandy_sambo",
    name: "Shurandy Sambo",
    team: "cw",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "roshon_van_eijma",
    name: "Roshon van Eijma",
    team: "cw",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "juninho_bacuna",
    name: "Juninho Bacuna",
    team: "cw",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "leandro_bacuna",
    name: "Leandro Bacuna",
    team: "cw",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "livano_comenencia",
    name: "Livano Comenencia",
    team: "cw",
    position: "MF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "kevin_felida",
    name: "Kevin Felida",
    team: "cw",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "arjany_martha",
    name: "Arjany Martha",
    team: "cw",
    position: "MF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "tyrese_noslin",
    name: "Tyrese Noslin",
    team: "cw",
    position: "MF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "godfried_roemeratoe",
    name: "Godfried Roemeratoe",
    team: "cw",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "jeremy_antonisse",
    name: "Jeremy Antonisse",
    team: "cw",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  {
    id: "tahith_chong",
    name: "Tahith Chong",
    team: "cw",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "kenji_gorre",
    name: "Kenji Gorré",
    team: "cw",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "sontje_hansen",
    name: "Sontje Hansen",
    team: "cw",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  {
    id: "gervane_kastaneer",
    name: "Gervane Kastaneer",
    team: "cw",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "brandley_kuwas",
    name: "Brandley Kuwas",
    team: "cw",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "jurgen_locadia",
    name: "Jürgen Locadia",
    team: "cw",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "jearl_margaritha",
    name: "Jearl Margaritha",
    team: "cw",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  // ======================
  // EQUADOR
  // ======================

  {
    id: "hernan_galindez",
    name: "Hernán Galíndez",
    team: "ec",
    position: "GK",
    age: 38,
    status: "confirmed",
  },
  {
    id: "moises_ramirez",
    name: "Moisés Ramírez",
    team: "ec",
    position: "GK",
    age: 25,
    status: "confirmed",
  },
  {
    id: "gonzalo_valle",
    name: "Gonzalo Valle",
    team: "ec",
    position: "GK",
    age: 29,
    status: "confirmed",
  },

  {
    id: "piero_hincapie",
    name: "Piero Hincapié",
    team: "ec",
    position: "DF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "willian_pacho",
    name: "Willian Pacho",
    team: "ec",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "pervis_estupinan",
    name: "Pervis Estupiñán",
    team: "ec",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "felix_torres",
    name: "Félix Torres",
    team: "ec",
    position: "DF",
    age: 28,
    status: "confirmed",
  },

  {
    id: "joel_ordonez",
    name: "Joel Ordóñez",
    team: "ec",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "jackson_porozo",
    name: "Jackson Porozo",
    team: "ec",
    position: "DF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "angelo_preciado",
    name: "Ángelo Preciado",
    team: "ec",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "moises_caicedo",
    name: "Moisés Caicedo",
    team: "ec",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "alan_franco",
    name: "Alan Franco",
    team: "ec",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "kendry_paez",
    name: "Kendry Páez",
    team: "ec",
    position: "MF",
    age: 19,
    status: "confirmed",
  },

  {
    id: "pedro_vite",
    name: "Pedro Vite",
    team: "ec",
    position: "MF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "jordy_alcivar",
    name: "Jordy Alcívar",
    team: "ec",
    position: "MF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "denil_castillo",
    name: "Denil Castillo",
    team: "ec",
    position: "MF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "yaimar_medina",
    name: "Yaimar Medina",
    team: "ec",
    position: "MF",
    age: 20,
    status: "confirmed",
  },

  {
    id: "enner_valencia",
    name: "Enner Valencia",
    team: "ec",
    position: "FW",
    age: 36,
    status: "confirmed",
  },

  {
    id: "gonzalo_plata",
    name: "Gonzalo Plata",
    team: "ec",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "alan_minda",
    name: "Alan Minda",
    team: "ec",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  {
    id: "john_yeboah",
    name: "John Yeboah",
    team: "ec",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "kevin_rodriguez",
    name: "Kevin Rodríguez",
    team: "ec",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "jordy_caicedo",
    name: "Jordy Caicedo",
    team: "ec",
    position: "FW",
    age: 27,
    status: "confirmed",
  },

  {
    id: "nilson_angulo",
    name: "Nilson Angulo",
    team: "ec",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  {
    id: "anthony_valencia",
    name: "Anthony Valencia",
    team: "ec",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  {
    id: "jeremy_arevalo",
    name: "Jeremy Arévalo",
    team: "ec",
    position: "FW",
    age: 20,
    status: "confirmed",
  },

  // ======================
  // HOLANDA
  // ======================

  {
    id: "bart_verbruggen",
    name: "Bart Verbruggen",
    team: "nl",
    position: "GK",
    age: 23,
    status: "confirmed",
  },
  {
    id: "mark_flekken",
    name: "Mark Flekken",
    team: "nl",
    position: "GK",
    age: 32,
    status: "confirmed",
  },
  {
    id: "robin_roefs",
    name: "Robin Roefs",
    team: "nl",
    position: "GK",
    age: 22,
    status: "confirmed",
  },

  {
    id: "denzel_dumfries",
    name: "Denzel Dumfries",
    team: "nl",
    position: "DF",
    age: 29,
    status: "confirmed",
  },

  // listado como defensor, mas normalmente atua como volante/lateral
  {
    id: "mats_wieffer",
    name: "Mats Wieffer",
    team: "nl",
    position: "MF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "virgil_van_dijk",
    name: "Virgil van Dijk",
    team: "nl",
    position: "DF",
    age: 34,
    status: "confirmed",
  },

  {
    id: "jan_paul_van_hecke",
    name: "Jan Paul van Hecke",
    team: "nl",
    position: "DF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "jurrien_timber",
    name: "Jurriën Timber",
    team: "nl",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "nathan_ake",
    name: "Nathan Aké",
    team: "nl",
    position: "DF",
    age: 30,
    status: "confirmed",
  },

  {
    id: "micky_van_de_ven",
    name: "Micky van de Ven",
    team: "nl",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "jorrel_hato",
    name: "Jorrel Hato",
    team: "nl",
    position: "DF",
    age: 19,
    status: "confirmed",
  },

  {
    id: "frenkie_de_jong",
    name: "Frenkie de Jong",
    team: "nl",
    position: "MF",
    age: 28,
    status: "confirmed",
  },

  {
    id: "tijjani_reijnders",
    name: "Tijjani Reijnders",
    team: "nl",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "ryan_gravenberch",
    name: "Ryan Gravenberch",
    team: "nl",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "teun_koopmeiners",
    name: "Teun Koopmeiners",
    team: "nl",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "justin_kluivert",
    name: "Justin Kluivert",
    team: "nl",
    position: "MF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "marten_de_roon",
    name: "Marten de Roon",
    team: "nl",
    position: "MF",
    age: 34,
    status: "confirmed",
  },

  {
    id: "quinten_timber",
    name: "Quinten Timber",
    team: "nl",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  { id: "guus_til", name: "Guus Til", team: "nl", position: "MF", age: 27, status: "confirmed" },

  {
    id: "memphis_depay",
    name: "Memphis Depay",
    team: "nl",
    position: "FW",
    age: 32,
    status: "confirmed",
  },

  {
    id: "cody_gakpo",
    name: "Cody Gakpo",
    team: "nl",
    position: "FW",
    age: 27,
    status: "confirmed",
  },

  {
    id: "donyell_malen",
    name: "Donyell Malen",
    team: "nl",
    position: "FW",
    age: 27,
    status: "confirmed",
  },

  {
    id: "crepin_summerville",
    name: "Crysencio Summerville",
    team: "nl",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  { id: "noa_lang", name: "Noa Lang", team: "nl", position: "FW", age: 26, status: "confirmed" },

  {
    id: "wout_weghorst",
    name: "Wout Weghorst",
    team: "nl",
    position: "FW",
    age: 33,
    status: "confirmed",
  },

  {
    id: "brian_brobbey",
    name: "Brian Brobbey",
    team: "nl",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  // ======================
  // JAPÃO
  // ======================

  {
    id: "zion_suzuki",
    name: "Zion Suzuki",
    team: "jp",
    position: "GK",
    age: 22,
    status: "confirmed",
  },
  {
    id: "tomoki_hayakawa",
    name: "Tomoki Hayakawa",
    team: "jp",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "keisuke_osako",
    name: "Keisuke Osako",
    team: "jp",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "yuto_nagatomo",
    name: "Yuto Nagatomo",
    team: "jp",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "shogo_taniguchi",
    name: "Shogo Taniguchi",
    team: "jp",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "ko_itakura",
    name: "Ko Itakura",
    team: "jp",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "tsuyoshi_watanabe",
    name: "Tsuyoshi Watanabe",
    team: "jp",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "takehiro_tomiyasu",
    name: "Takehiro Tomiyasu",
    team: "jp",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "hiroki_ito",
    name: "Hiroki Ito",
    team: "jp",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "ayumu_seko",
    name: "Ayumu Seko",
    team: "jp",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "yukinari_sugawara",
    name: "Yukinari Sugawara",
    team: "jp",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "junnosuke_suzuki",
    name: "Junnosuke Suzuki",
    team: "jp",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "wataru_endo",
    name: "Wataru Endo",
    team: "jp",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "junya_ito",
    name: "Junya Ito",
    team: "jp",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "daichi_kamada",
    name: "Daichi Kamada",
    team: "jp",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "ritsu_doan",
    name: "Ritsu Doan",
    team: "jp",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "ao_tanaka",
    name: "Ao Tanaka",
    team: "jp",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "keito_nakamura",
    name: "Keito Nakamura",
    team: "jp",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "kaishu_sano",
    name: "Kaishu Sano",
    team: "jp",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "takefusa_kubo",
    name: "Takefusa Kubo",
    team: "jp",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "koki_ogawa",
    name: "Koki Ogawa",
    team: "jp",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "daizen_maeda",
    name: "Daizen Maeda",
    team: "jp",
    position: "FW",
    age: null,
    status: "confirmed",
  },
  {
    id: "ayase_ueda",
    name: "Ayase Ueda",
    team: "jp",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "yuito_suzuki",
    name: "Yuito Suzuki",
    team: "jp",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  {
    id: "kento_shoigai",
    name: "Kento Shoigai",
    team: "jp",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "keisuke_goto",
    name: "Keisuke Goto",
    team: "jp",
    position: "FW",
    age: 20,
    status: "confirmed",
  },

  // ======================
  // SUÉCIA
  // ======================

  {
    id: "kristoffer_nordfeldt",
    name: "Kristoffer Nordfeldt",
    team: "se",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "viktor_johansson",
    name: "Viktor Johansson",
    team: "se",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "jacob_widell_zetterstrom",
    name: "Jacob Widell Zetterstrom",
    team: "se",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "daniel_svensson",
    name: "Daniel Svensson",
    team: "se",
    position: "DF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "victor_nilsson_lindelof",
    name: "Victor Nilsson Lindelöf",
    team: "se",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "emil_holm",
    name: "Emil Holm",
    team: "se",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "isak_hien",
    name: "Isak Hien",
    team: "se",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "carl_starfelt",
    name: "Carl Starfelt",
    team: "se",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "gustav_lagerbielke",
    name: "Gustav Lagerbielke",
    team: "se",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "gabriel_gudmundsson",
    name: "Gabriel Gudmundsson",
    team: "se",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "hjalmar_ekdal",
    name: "Hjalmar Ekdal",
    team: "se",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "elliot_stroud",
    name: "Elliot Stroud",
    team: "se",
    position: "DF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "eric_smith",
    name: "Eric Smith",
    team: "se",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "taha_ali",
    name: "Taha Ali",
    team: "se",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "yasin_ayari",
    name: "Yasin Ayari",
    team: "se",
    position: "MF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "lucas_bergvall",
    name: "Lucas Bergvall",
    team: "se",
    position: "MF",
    age: 19,
    status: "confirmed",
  },

  {
    id: "jesper_karlstrom",
    name: "Jesper Karlstrom",
    team: "se",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "benjamin_nygren",
    name: "Benjamin Nygren",
    team: "se",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "mattias_svanberg",
    name: "Mattias Svanberg",
    team: "se",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "besfort_zeneli",
    name: "Besfort Zeneli",
    team: "se",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "alexander_bernhardsson",
    name: "Alexander Bernhardsson",
    team: "se",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "anthony_elanga",
    name: "Anthony Elanga",
    team: "se",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  {
    id: "viktor_gyokeres",
    name: "Viktor Gyökeres",
    team: "se",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "alexander_isak",
    name: "Alexander Isak",
    team: "se",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "gustav_nilsson",
    name: "Gustav Nilsson",
    team: "se",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "ken_sema",
    name: "Ken Sema",
    team: "se",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  // ======================
  // TUNÍSIA
  // ======================

  {
    id: "sabri_ben_hessen",
    name: "Sabri Ben Hessen",
    team: "tn",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "abdelmouhib_chamakh",
    name: "Abdelmouhib Chamakh",
    team: "tn",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "aymen_dahman",
    name: "Aymen Dahman",
    team: "tn",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "ali_abdi",
    name: "Ali Abdi",
    team: "tn",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "adem_arous",
    name: "Adem Arous",
    team: "tn",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "mohamed_amine_ben_hamida",
    name: "Mohamed Amine Ben Hamida",
    team: "tn",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "dylan_bronn",
    name: "Dylan Bronn",
    team: "tn",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "raed_chikhaoui",
    name: "Raed Chikhaoui",
    team: "tn",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "moutaz_neffati",
    name: "Moutaz Neffati",
    team: "tn",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "omar_rekik",
    name: "Omar Rekik",
    team: "tn",
    position: "DF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "montassar_talbi",
    name: "Montassar Talbi",
    team: "tn",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "yan_valery",
    name: "Yan Valery",
    team: "tn",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "mortadha_ben_ouanes",
    name: "Mortadha Ben Ouanes",
    team: "tn",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "anis_ben_slimane",
    name: "Anis Ben Slimane",
    team: "tn",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "ismael_gharbi",
    name: "Ismael Gharbi",
    team: "tn",
    position: "MF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "rani_khedira",
    name: "Rani Khedira",
    team: "tn",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "mohamed_hadj_mahmoud",
    name: "Mohamed Hadj Mahmoud",
    team: "tn",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "hannibal_mejbri",
    name: "Hannibal Mejbri",
    team: "tn",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "ellyes_skhiri",
    name: "Ellyes Skhiri",
    team: "tn",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "elias_achouri",
    name: "Elias Achouri",
    team: "tn",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "khalil_ayari",
    name: "Khalil Ayari",
    team: "tn",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "firas_chaouat",
    name: "Firas Chaouat",
    team: "tn",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "rayan_elloumi",
    name: "Rayan Elloumi",
    team: "tn",
    position: "FW",
    age: 20,
    status: "confirmed",
  },

  {
    id: "hazem_mastouri",
    name: "Hazem Mastouri",
    team: "tn",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "elias_saad",
    name: "Elias Saad",
    team: "tn",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "sebastian_tounekti",
    name: "Sebastian Tounekti",
    team: "tn",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  // ======================
  // BÉLGICA
  // ======================

  {
    id: "thibaut_courtois",
    name: "Thibaut Courtois",
    team: "be",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "senne_lammens",
    name: "Senne Lammens",
    team: "be",
    position: "GK",
    age: 22,
    status: "confirmed",
  },
  {
    id: "mike_penders",
    name: "Mike Penders",
    team: "be",
    position: "GK",
    age: 19,
    status: "confirmed",
  },

  {
    id: "timothy_castagne",
    name: "Timothy Castagne",
    team: "be",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "zeno_debast",
    name: "Zeno Debast",
    team: "be",
    position: "DF",
    age: 21,
    status: "confirmed",
  },
  {
    id: "maxim_de_cuyper",
    name: "Maxim De Cuyper",
    team: "be",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "koni_de_winter",
    name: "Koni De Winter",
    team: "be",
    position: "DF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "brandon_mechele",
    name: "Brandon Mechele",
    team: "be",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "thomas_meunier",
    name: "Thomas Meunier",
    team: "be",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "nathan_ngoy",
    name: "Nathan Ngoy",
    team: "be",
    position: "DF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "joaquin_seys",
    name: "Joaquin Seys",
    team: "be",
    position: "DF",
    age: 20,
    status: "confirmed",
  },

  {
    id: "arthur_theate",
    name: "Arthur Theate",
    team: "be",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "kevin_de_bruyne",
    name: "Kevin De Bruyne",
    team: "be",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "amadou_onana",
    name: "Amadou Onana",
    team: "be",
    position: "MF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "nicolas_raskin",
    name: "Nicolas Raskin",
    team: "be",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "youri_tielemans",
    name: "Youri Tielemans",
    team: "be",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "hans_vanaken",
    name: "Hans Vanaken",
    team: "be",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "axel_witsel",
    name: "Axel Witsel",
    team: "be",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "charles_de_ketelaere",
    name: "Charles De Ketelaere",
    team: "be",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  {
    id: "jeremy_doku",
    name: "Jeremy Doku",
    team: "be",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  {
    id: "matias_fernandez_pardo",
    name: "Matias Fernandez-Pardo",
    team: "be",
    position: "FW",
    age: 20,
    status: "confirmed",
  },

  {
    id: "romelu_lukaku",
    name: "Romelu Lukaku",
    team: "be",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "dodi_lukebakio",
    name: "Dodi Lukebakio",
    team: "be",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "diego_moreira",
    name: "Diego Moreira",
    team: "be",
    position: "FW",
    age: 20,
    status: "confirmed",
  },

  {
    id: "alexis_saelemaekers",
    name: "Alexis Saelemaekers",
    team: "be",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "leandro_trossard",
    name: "Leandro Trossard",
    team: "be",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  // ======================
  // EGITO
  // ======================

  {
    id: "mohamed_el_shenawy",
    name: "Mohamed El Shenawy",
    team: "eg",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "mostafa_shobeir",
    name: "Mostafa Shobeir",
    team: "eg",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "el_mahdi_soliman",
    name: "El Mahdi Soliman",
    team: "eg",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "mohamed_hani",
    name: "Mohamed Hani",
    team: "eg",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "tarek_hamed",
    name: "Tarek Hamed",
    team: "eg",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "hamdi_fathy",
    name: "Hamdi Fathy",
    team: "eg",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "ramy_rabia",
    name: "Ramy Rabia",
    team: "eg",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "yasser_ibrahim",
    name: "Yasser Ibrahim",
    team: "eg",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "hossam_abdel_maguid",
    name: "Hossam Abdel-Maguid",
    team: "eg",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "mohamed_abdel_moniem",
    name: "Mohamed Abdel-Moniem",
    team: "eg",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "ahmed_fotouh",
    name: "Ahmed Fotouh",
    team: "eg",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "karim_hafez",
    name: "Karim Hafez",
    team: "eg",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "marwan_attia",
    name: "Marwan Attia",
    team: "eg",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "mohand_lashin",
    name: "Mohand Lashin",
    team: "eg",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "nabil_emad_dunga",
    name: "Nabil Emad Dunga",
    team: "eg",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "mahmoud_saber",
    name: "Mahmoud Saber",
    team: "eg",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "ahmed_sayed_zizo",
    name: "Ahmed Sayed Zizo",
    team: "eg",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "imam_ashour",
    name: "Imam Ashour",
    team: "eg",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "mostafa_abdel_raouf_ziko",
    name: "Mostafa Abdel-Raouf Ziko",
    team: "eg",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "mahmoud_trezeguet",
    name: "Mahmoud Trezeguet",
    team: "eg",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "ibrahim_adel",
    name: "Ibrahim Adel",
    team: "eg",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "haithem_hassan",
    name: "Haithem Hassan",
    team: "eg",
    position: "MF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "mohamed_salah",
    name: "Mohamed Salah",
    team: "eg",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "omar_marmoush",
    name: "Omar Marmoush",
    team: "eg",
    position: "FW",
    age: 26,
    status: "confirmed",
  },

  {
    id: "akram_tawfiq",
    name: "Akram Tawfiq",
    team: "eg",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "hamza_abdel_karim",
    name: "Hamza Abdel-Karim",
    team: "eg",
    position: "FW",
    age: 20,
    status: "confirmed",
  },

  // ======================
  // IRÃ
  // ======================

  {
    id: "alireza_beiranvand",
    name: "Alireza Beiranvand",
    team: "ir",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "seyed_hossein_hosseini",
    name: "Seyed Hossein Hosseini",
    team: "ir",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "mohammad_khalifeh",
    name: "Mohammad Khalifeh",
    team: "ir",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "payam_niazmand",
    name: "Payam Niazmand",
    team: "ir",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "danial_eiri",
    name: "Danial Eiri",
    team: "ir",
    position: "DF",
    age: 21,
    status: "confirmed",
  },
  {
    id: "ehsan_hajsafi",
    name: "Ehsan Hajsafi",
    team: "ir",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "saleh_hardani",
    name: "Saleh Hardani",
    team: "ir",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "hossein_kanaani",
    name: "Hossein Kanaani",
    team: "ir",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "shoja_khalilzadeh",
    name: "Shoja Khalilzadeh",
    team: "ir",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "milad_mohammadi",
    name: "Milad Mohammadi",
    team: "ir",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  // Corrigindo a lista: "Ali Nemati Omid Noorafkan"
  // são dois jogadores separados
  {
    id: "ali_nemati",
    name: "Ali Nemati",
    team: "ir",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "omid_noorafkan",
    name: "Omid Noorafkan",
    team: "ir",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "ramin_rezaeian",
    name: "Ramin Rezaeian",
    team: "ir",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "rouzbeh_cheshmi",
    name: "Rouzbeh Cheshmi",
    team: "ir",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "saeid_ezatolahi",
    name: "Saeid Ezatolahi",
    team: "ir",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "mehdi_ghaedi",
    name: "Mehdi Ghaedi",
    team: "ir",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "saman_ghoddos",
    name: "Saman Ghoddos",
    team: "ir",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "mohammad_ghorbani",
    name: "Mohammad Ghorbani",
    team: "ir",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "alireza_jahanbakhsh",
    name: "Alireza Jahanbakhsh",
    team: "ir",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "mohammad_mohebi",
    name: "Mohammad Mohebi",
    team: "ir",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "amir_mohammad_razzaghinia",
    name: "Amir Mohammad Razzaghinia",
    team: "ir",
    position: "MF",
    age: 20,
    status: "confirmed",
  },

  {
    id: "mehdi_torabi",
    name: "Mehdi Torabi",
    team: "ir",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "aria_yousefi",
    name: "Aria Yousefi",
    team: "ir",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "ali_alipour",
    name: "Ali Alipour",
    team: "ir",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "dennis_dargahi",
    name: "Dennis Dargahi",
    team: "ir",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "hadi_habibinejad",
    name: "Hadi Habibinejad",
    team: "ir",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "amirhossein_hosseinzadeh",
    name: "Amirhossein Hosseinzadeh",
    team: "ir",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  {
    id: "amirhossein_mahmoudi",
    name: "Amirhossein Mahmoudi",
    team: "ir",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "kasra_taheri",
    name: "Kasra Taheri",
    team: "ir",
    position: "FW",
    age: 18,
    status: "confirmed",
  },

  {
    id: "mehdi_taremi",
    name: "Mehdi Taremi",
    team: "ir",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  // ======================
  // NOVA ZELÂNDIA
  // ======================

  {
    id: "max_crocombe",
    name: "Max Crocombe",
    team: "nz",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "alex_paulsen",
    name: "Alex Paulsen",
    team: "nz",
    position: "GK",
    age: 22,
    status: "confirmed",
  },
  {
    id: "michael_woud",
    name: "Michael Woud",
    team: "nz",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "tyler_bindon",
    name: "Tyler Bindon",
    team: "nz",
    position: "DF",
    age: 20,
    status: "confirmed",
  },
  {
    id: "michael_boxall",
    name: "Michael Boxall",
    team: "nz",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "liberato_cacace",
    name: "Liberato Cacace",
    team: "nz",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "francis_de_vries",
    name: "Francis de Vries",
    team: "nz",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "callan_elliot",
    name: "Callan Elliot",
    team: "nz",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "tim_payne",
    name: "Tim Payne",
    team: "nz",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "nando_pijnaker",
    name: "Nando Pijnaker",
    team: "nz",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "tommy_smith",
    name: "Tommy Smith",
    team: "nz",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "finn_surman",
    name: "Finn Surman",
    team: "nz",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "lachlan_bayliss",
    name: "Lachlan Bayliss",
    team: "nz",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "joe_bell",
    name: "Joe Bell",
    team: "nz",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "matt_garbett",
    name: "Matt Garbett",
    team: "nz",
    position: "MF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "ben_old",
    name: "Ben Old",
    team: "nz",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "alex_rufer",
    name: "Alex Rufer",
    team: "nz",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "sarpreet_singh",
    name: "Sarpreet Singh",
    team: "nz",
    position: "MF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "marko_stamenic",
    name: "Marko Stamenic",
    team: "nz",
    position: "MF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "ryan_thomas",
    name: "Ryan Thomas",
    team: "nz",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "kosta_barbarouses",
    name: "Kosta Barbarouses",
    team: "nz",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "eli_just",
    name: "Eli Just",
    team: "nz",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  {
    id: "callum_mccowatt",
    name: "Callum McCowatt",
    team: "nz",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "jesse_randall",
    name: "Jesse Randall",
    team: "nz",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  {
    id: "ben_waine",
    name: "Ben Waine",
    team: "nz",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  {
    id: "chris_wood",
    name: "Chris Wood",
    team: "nz",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  // ======================
  // ARÁBIA SAUDITA
  // ======================

  {
    id: "ahmed_al_kassar",
    name: "Ahmed Al Kassar",
    team: "sa",
    position: "GK",
    age: 34,
    status: "confirmed",
  },
  {
    id: "mohammed_al_owais",
    name: "Mohammed Al Owais",
    team: "sa",
    position: "GK",
    age: 34,
    status: "confirmed",
  },
  {
    id: "nawaf_al_aqidi",
    name: "Nawaf Al Aqidi",
    team: "sa",
    position: "GK",
    age: 25,
    status: "confirmed",
  },

  {
    id: "saud_abdulhamid",
    name: "Saud Abdulhamid",
    team: "sa",
    position: "DF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "mohammed_abu_al_shamat",
    name: "Mohammed Abu Al Shamat",
    team: "sa",
    position: "DF",
    age: 26,
    status: "confirmed",
  },

  // normalmente atua como ponta, mas veio listado na defesa
  {
    id: "khalid_al_ghannam",
    name: "Khalid Al Ghannam",
    team: "sa",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  {
    id: "moteb_al_harbi",
    name: "Moteb Al Harbi",
    team: "sa",
    position: "DF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "abdulelah_al_amri",
    name: "Abdulelah Al Amri",
    team: "sa",
    position: "DF",
    age: 28,
    status: "confirmed",
  },

  {
    id: "nawaf_boushal",
    name: "Nawaf Boushal",
    team: "sa",
    position: "DF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "hassan_kadesh",
    name: "Hassan Kadesh",
    team: "sa",
    position: "DF",
    age: 33,
    status: "confirmed",
  },

  {
    id: "ali_lajami",
    name: "Ali Lajami",
    team: "sa",
    position: "DF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "ali_majrashi",
    name: "Ali Majrashi",
    team: "sa",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "hassan_tambakti",
    name: "Hassan Tambakti",
    team: "sa",
    position: "DF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "jehad_thikri",
    name: "Jehad Thikri",
    team: "sa",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "nasser_al_dawsari",
    name: "Nasser Al Dawsari",
    team: "sa",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "alaa_al_hajji",
    name: "Alaa Al Hajji",
    team: "sa",
    position: "MF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "ziyad_al_johani",
    name: "Ziyad Al Johani",
    team: "sa",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "musab_al_juwayr",
    name: "Musab Al Juwayr",
    team: "sa",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "abdullah_al_khaibari",
    name: "Abdullah Al Khaibari",
    team: "sa",
    position: "MF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "mohammed_kanno",
    name: "Mohammed Kanno",
    team: "sa",
    position: "MF",
    age: 31,
    status: "confirmed",
  },

  {
    id: "sultan_mandash",
    name: "Sultan Mandash",
    team: "sa",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "ayman_yahya",
    name: "Ayman Yahya",
    team: "sa",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "feras_al_brikan",
    name: "Feras Al Brikan",
    team: "sa",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "salem_al_dawsari",
    name: "Salem Al Dawsari",
    team: "sa",
    position: "FW",
    age: 34,
    status: "confirmed",
  },

  {
    id: "abdullah_al_hamdan",
    name: "Abdullah Al Hamdan",
    team: "sa",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "saleh_al_shehri",
    name: "Saleh Al Shehri",
    team: "sa",
    position: "FW",
    age: 32,
    status: "confirmed",
  },

  // ======================
  // CABO VERDE
  // ======================

  {
    id: "carlos_dos_santos",
    name: "Carlos dos Santos",
    team: "cv",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "marcio_rosa",
    name: "Márcio Rosa",
    team: "cv",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "vozinha",
    name: "Vozinha",
    team: "cv",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "sidny_cabral",
    name: "Sidny Cabral",
    team: "cv",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "diney_borges",
    name: "Diney Borges",
    team: "cv",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "logan_costa",
    name: "Logan Costa",
    team: "cv",
    position: "DF",
    age: 24,
    status: "confirmed",
  },
  {
    id: "roberto_lopes",
    name: "Roberto Lopes",
    team: "cv",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "steven_moreira",
    name: "Steven Moreira",
    team: "cv",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "wagner_pina",
    name: "Wagner Pina",
    team: "cv",
    position: "DF",
    age: 22,
    status: "confirmed",
  },
  {
    id: "kelvin_pires",
    name: "Kelvin Pires",
    team: "cv",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "stopira",
    name: "Stopira",
    team: "cv",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "telmo_arcanjo",
    name: "Telmo Arcanjo",
    team: "cv",
    position: "MF",
    age: 23,
    status: "confirmed",
  },
  {
    id: "deroy_duarte",
    name: "Deroy Duarte",
    team: "cv",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "laros_duarte",
    name: "Laros Duarte",
    team: "cv",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "joao_paulo_fernandes",
    name: "João Paulo Fernandes",
    team: "cv",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "jamiro_monteiro",
    name: "Jamiro Monteiro",
    team: "cv",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "kevin_pina",
    name: "Kevin Pina",
    team: "cv",
    position: "MF",
    age: null,
    status: "confirmed",
  },
  {
    id: "yannick_semedo",
    name: "Yannick Semedo",
    team: "cv",
    position: "MF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "gilson_benchimol",
    name: "Gilson Benchimol",
    team: "cv",
    position: "FW",
    age: 23,
    status: "confirmed",
  },
  {
    id: "jovane_cabral",
    name: "Jovane Cabral",
    team: "cv",
    position: "FW",
    age: 26,
    status: "confirmed",
  },

  {
    id: "dailon_livramento",
    name: "Dailon Livramento",
    team: "cv",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  {
    id: "ryan_mendes",
    name: "Ryan Mendes",
    team: "cv",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "nuno_da_costa",
    name: "Nuno da Costa",
    team: "cv",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "garry_rodrigues",
    name: "Garry Rodrigues",
    team: "cv",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "willy_semedo",
    name: "Willy Semedo",
    team: "cv",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "helio_varela",
    name: "Hélio Varela",
    team: "cv",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  // ======================
  // ESPANHA
  // ======================

  {
    id: "unai_simon",
    name: "Unai Simón",
    team: "es",
    position: "GK",
    age: 29,
    status: "confirmed",
  },
  {
    id: "david_raya",
    name: "David Raya",
    team: "es",
    position: "GK",
    age: 29,
    status: "confirmed",
  },
  {
    id: "joan_garcia",
    name: "Joan García",
    team: "es",
    position: "GK",
    age: 24,
    status: "confirmed",
  },

  {
    id: "marc_cucurella",
    name: "Marc Cucurella",
    team: "es",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "alex_grimaldo",
    name: "Álex Grimaldo",
    team: "es",
    position: "DF",
    age: 30,
    status: "confirmed",
  },

  {
    id: "pau_cubarsi",
    name: "Pau Cubarsí",
    team: "es",
    position: "DF",
    age: 18,
    status: "confirmed",
  },

  {
    id: "aymeric_laporte",
    name: "Aymeric Laporte",
    team: "es",
    position: "DF",
    age: 31,
    status: "confirmed",
  },

  {
    id: "marc_pubill",
    name: "Marc Pubill",
    team: "es",
    position: "DF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "eric_garcia",
    name: "Eric García",
    team: "es",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  // normalmente atua como meio-campista, mas pode jogar na lateral
  {
    id: "marcos_llorente",
    name: "Marcos Llorente",
    team: "es",
    position: "MF",
    age: 30,
    status: "confirmed",
  },

  {
    id: "pedro_porro",
    name: "Pedro Porro",
    team: "es",
    position: "DF",
    age: 26,
    status: "confirmed",
  },

  { id: "pedri", name: "Pedri", team: "es", position: "MF", age: 23, status: "confirmed" },

  {
    id: "fabian_ruiz",
    name: "Fabián Ruiz",
    team: "es",
    position: "MF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "martin_zubimendi",
    name: "Martín Zubimendi",
    team: "es",
    position: "MF",
    age: 26,
    status: "confirmed",
  },

  { id: "gavi", name: "Gavi", team: "es", position: "MF", age: 21, status: "confirmed" },

  { id: "rodri", name: "Rodri", team: "es", position: "MF", age: 30, status: "confirmed" },

  {
    id: "alex_baena",
    name: "Álex Baena",
    team: "es",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "mikel_merino",
    name: "Mikel Merino",
    team: "es",
    position: "MF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "mikel_oyarzabal",
    name: "Mikel Oyarzabal",
    team: "es",
    position: "FW",
    age: 28,
    status: "confirmed",
  },

  { id: "dani_olmo", name: "Dani Olmo", team: "es", position: "FW", age: 27, status: "confirmed" },

  {
    id: "nico_williams",
    name: "Nico Williams",
    team: "es",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  {
    id: "yeremy_pino",
    name: "Yeremy Pino",
    team: "es",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  {
    id: "ferran_torres",
    name: "Ferran Torres",
    team: "es",
    position: "FW",
    age: 26,
    status: "confirmed",
  },

  {
    id: "borja_iglesias",
    name: "Borja Iglesias",
    team: "es",
    position: "FW",
    age: 33,
    status: "confirmed",
  },

  {
    id: "victor_munoz",
    name: "Víctor Muñoz",
    team: "es",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  {
    id: "lamine_yamal",
    name: "Lamine Yamal",
    team: "es",
    position: "FW",
    age: 19,
    status: "confirmed",
  },

  // ======================
  // URUGUAI
  // ======================

  {
    id: "sergio_rochet",
    name: "Sergio Rochet",
    team: "uy",
    position: "GK",
    age: 33,
    status: "confirmed",
  },
  {
    id: "fernando_muslera",
    name: "Fernando Muslera",
    team: "uy",
    position: "GK",
    age: 40,
    status: "confirmed",
  },
  {
    id: "santiago_mele",
    name: "Santiago Mele",
    team: "uy",
    position: "GK",
    age: 28,
    status: "confirmed",
  },

  {
    id: "guillermo_varela",
    name: "Guillermo Varela",
    team: "uy",
    position: "DF",
    age: 32,
    status: "confirmed",
  },

  {
    id: "ronald_araujo",
    name: "Ronald Araújo",
    team: "uy",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "jose_maria_gimenez",
    name: "José María Giménez",
    team: "uy",
    position: "DF",
    age: 30,
    status: "confirmed",
  },

  {
    id: "santiago_bueno",
    name: "Santiago Bueno",
    team: "uy",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "sebastian_caceres",
    name: "Sebastián Cáceres",
    team: "uy",
    position: "DF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "mathias_olivera",
    name: "Mathías Olivera",
    team: "uy",
    position: "DF",
    age: 28,
    status: "confirmed",
  },

  {
    id: "joaquin_piquerez",
    name: "Joaquín Piquerez",
    team: "uy",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "matias_vina",
    name: "Matías Viña",
    team: "uy",
    position: "DF",
    age: 28,
    status: "confirmed",
  },

  {
    id: "juan_manuel_sanabria",
    name: "Juan Manuel Sanabria",
    team: "uy",
    position: "MF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "manuel_ugarte",
    name: "Manuel Ugarte",
    team: "uy",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "emiliano_martinez",
    name: "Emiliano Martínez",
    team: "uy",
    position: "MF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "rodrigo_bentancur",
    name: "Rodrigo Bentancur",
    team: "uy",
    position: "MF",
    age: 28,
    status: "confirmed",
  },

  {
    id: "federico_valverde",
    name: "Federico Valverde",
    team: "uy",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "giorgian_de_arrascaeta",
    name: "Giorgian De Arrascaeta",
    team: "uy",
    position: "MF",
    age: 32,
    status: "confirmed",
  },

  {
    id: "nicolas_de_la_cruz",
    name: "Nicolás De La Cruz",
    team: "uy",
    position: "MF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "rodrigo_zalazar",
    name: "Rodrigo Zalazar",
    team: "uy",
    position: "MF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "agustin_canobbio",
    name: "Agustín Canobbio",
    team: "uy",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "facundo_pellistri",
    name: "Facundo Pellistri",
    team: "uy",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "maxi_araujo",
    name: "Maxi Araújo",
    team: "uy",
    position: "MF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "brian_rodriguez",
    name: "Brian Rodríguez",
    team: "uy",
    position: "MF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "rodrigo_aguirre",
    name: "Rodrigo Aguirre",
    team: "uy",
    position: "FW",
    age: 31,
    status: "confirmed",
  },

  {
    id: "federico_vinas",
    name: "Federico Viñas",
    team: "uy",
    position: "FW",
    age: 27,
    status: "confirmed",
  },

  {
    id: "darwin_nunez",
    name: "Darwin Núñez",
    team: "uy",
    position: "FW",
    age: 27,
    status: "confirmed",
  },

  // ======================
  // FRANÇA
  // ======================

  {
    id: "mike_maignan",
    name: "Mike Maignan",
    team: "fr",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "robin_risser",
    name: "Robin Risser",
    team: "fr",
    position: "GK",
    age: 20,
    status: "confirmed",
  },
  {
    id: "brice_samba",
    name: "Brice Samba",
    team: "fr",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "lucas_digne",
    name: "Lucas Digne",
    team: "fr",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "malo_gusto",
    name: "Malo Gusto",
    team: "fr",
    position: "DF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "lucas_hernandez",
    name: "Lucas Hernandez",
    team: "fr",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "theo_hernandez",
    name: "Theo Hernandez",
    team: "fr",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "ibrahima_konate",
    name: "Ibrahima Konaté",
    team: "fr",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "jules_kounde",
    name: "Jules Koundé",
    team: "fr",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "maxence_lacroix",
    name: "Maxence Lacroix",
    team: "fr",
    position: "DF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "william_saliba",
    name: "William Saliba",
    team: "fr",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "dayot_upamecano",
    name: "Dayot Upamecano",
    team: "fr",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "ngolo_kante",
    name: "N'Golo Kanté",
    team: "fr",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "manu_kone",
    name: "Manu Koné",
    team: "fr",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "adrien_rabiot",
    name: "Adrien Rabiot",
    team: "fr",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "aurelien_tchouameni",
    name: "Aurélien Tchouaméni",
    team: "fr",
    position: "MF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "warren_zaire_emery",
    name: "Warren Zaïre-Emery",
    team: "fr",
    position: "MF",
    age: 19,
    status: "confirmed",
  },

  {
    id: "maghnes_akliouche",
    name: "Maghnes Akliouche",
    team: "fr",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  {
    id: "bradley_barcola",
    name: "Bradley Barcola",
    team: "fr",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  {
    id: "rayan_cherki",
    name: "Rayan Cherki",
    team: "fr",
    position: "FW",
    age: 21,
    status: "confirmed",
  },

  {
    id: "ousmane_dembele",
    name: "Ousmane Dembélé",
    team: "fr",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "desire_doue",
    name: "Désiré Doué",
    team: "fr",
    position: "FW",
    age: 20,
    status: "confirmed",
  },

  {
    id: "jean_philippe_mateta",
    name: "Jean-Philippe Mateta",
    team: "fr",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "kylian_mbappe",
    name: "Kylian Mbappé",
    team: "fr",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "michael_olise",
    name: "Michael Olise",
    team: "fr",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  {
    id: "marcus_thuram",
    name: "Marcus Thuram",
    team: "fr",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  // ======================
  // IRAQUE
  // ======================

  {
    id: "fahad_talib",
    name: "Fahad Talib",
    team: "iq",
    position: "GK",
    age: 30,
    status: "confirmed",
  },
  {
    id: "jalal_hassan",
    name: "Jalal Hassan",
    team: "iq",
    position: "GK",
    age: 34,
    status: "confirmed",
  },
  {
    id: "ahmed_basil",
    name: "Ahmed Basil",
    team: "iq",
    position: "GK",
    age: 29,
    status: "confirmed",
  },

  {
    id: "hussein_ali",
    name: "Hussein Ali",
    team: "iq",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "manaf_younis",
    name: "Manaf Younis",
    team: "iq",
    position: "DF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "zaid_tahseen",
    name: "Zaid Tahseen",
    team: "iq",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "rebin_sulaka",
    name: "Rebin Sulaka",
    team: "iq",
    position: "DF",
    age: 33,
    status: "confirmed",
  },

  {
    id: "akam_hashem",
    name: "Akam Hashem",
    team: "iq",
    position: "DF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "merchas_doski",
    name: "Merchas Doski",
    team: "iq",
    position: "DF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "ahmed_yahya",
    name: "Ahmed Yahya",
    team: "iq",
    position: "DF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "zaid_ismail",
    name: "Zaid Ismail",
    team: "iq",
    position: "DF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "frans_putros",
    name: "Frans Putros",
    team: "iq",
    position: "DF",
    age: 32,
    status: "confirmed",
  },

  {
    id: "mustafa_saadoon",
    name: "Mustafa Saadoon",
    team: "iq",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "amir_al_ammari",
    name: "Amir Al Ammari",
    team: "iq",
    position: "MF",
    age: 28,
    status: "confirmed",
  },

  {
    id: "kevin_yakob",
    name: "Kevin Yakob",
    team: "iq",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "zidane_iqbal",
    name: "Zidane Iqbal",
    team: "iq",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "aimar_sher",
    name: "Aimar Sher",
    team: "iq",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "ibrahim_bayesh",
    name: "Ibrahim Bayesh",
    team: "iq",
    position: "MF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "ahmed_qasim",
    name: "Ahmed Qasim",
    team: "iq",
    position: "MF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "youssef_amyn",
    name: "Youssef Amyn",
    team: "iq",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "marko_farji",
    name: "Marko Farji",
    team: "iq",
    position: "MF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "ali_jassim",
    name: "Ali Jassim",
    team: "iq",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  {
    id: "ali_al_hamadi",
    name: "Ali Al Hamadi",
    team: "iq",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  {
    id: "ali_yousef",
    name: "Ali Yousef",
    team: "iq",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  {
    id: "aymen_hussein",
    name: "Aymen Hussein",
    team: "iq",
    position: "FW",
    age: 29,
    status: "confirmed",
  },

  {
    id: "mohanad_ali",
    name: "Mohanad Ali",
    team: "iq",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  // ======================
  // NORUEGA
  // ======================

  {
    id: "orjan_nyland",
    name: "Orjan Nyland",
    team: "no",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "egil_selvik",
    name: "Egil Selvik",
    team: "no",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "tangvik",
    name: "Tangvik",
    team: "no",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "kristoffer_ajer",
    name: "Kristoffer Ajer",
    team: "no",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "torbjorn_heggem",
    name: "Torbjorn Heggem",
    team: "no",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "leo_skiri_ostigard",
    name: "Leo Skiri Ostigard",
    team: "no",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "sondre_langas",
    name: "Sondre Langas",
    team: "no",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "henrik_falchener",
    name: "Henrik Falchener",
    team: "no",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "julian_ryerson",
    name: "Julian Ryerson",
    team: "no",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "marcus_holmgren_pedersen",
    name: "Marcus Holmgren Pedersen",
    team: "no",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "david_moller_wolfe",
    name: "David Moller Wolfe",
    team: "no",
    position: "DF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "fredrik_bjorkan",
    name: "Fredrik Bjorkan",
    team: "no",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "martin_odegaard",
    name: "Martin Odegaard",
    team: "no",
    position: "MF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "sander_berge",
    name: "Sander Berge",
    team: "no",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "fredrik_aursnes",
    name: "Fredrik Aursnes",
    team: "no",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "patrick_berg",
    name: "Patrick Berg",
    team: "no",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "kristian_thorstvedt",
    name: "Kristian Thorstvedt",
    team: "no",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "thelonious_asgard",
    name: "Thelonious Asgard",
    team: "no",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "morten_thorsby",
    name: "Morten Thorsby",
    team: "no",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "erling_haaland",
    name: "Erling Haaland",
    team: "no",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "alexander_sorloth",
    name: "Alexander Sorloth",
    team: "no",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "jorgen_strand_larsen",
    name: "Jorgen Strand Larsen",
    team: "no",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "antonio_nusa",
    name: "Antonio Nusa",
    team: "no",
    position: "FW",
    age: 20,
    status: "confirmed",
  },

  {
    id: "oscar_bobb",
    name: "Oscar Bobb",
    team: "no",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  {
    id: "andreas_schjelderup",
    name: "Andreas Schjelderup",
    team: "no",
    position: "FW",
    age: 21,
    status: "confirmed",
  },

  {
    id: "jans_petter_hauge",
    name: "Jans Petter Hauge",
    team: "no",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  // ======================
  // SENEGAL
  // ======================

  {
    id: "edouard_mendy",
    name: "Edouard Mendy",
    team: "sn",
    position: "GK",
    age: 34,
    status: "confirmed",
  },
  {
    id: "yehvann_diouf",
    name: "Yehvann Diouf",
    team: "sn",
    position: "GK",
    age: 26,
    status: "confirmed",
  },
  { id: "mory_diaw", name: "Mory Diaw", team: "sn", position: "GK", age: 32, status: "confirmed" },

  // listado como defensor, embora costume atuar mais avançado
  {
    id: "krepin_diatta",
    name: "Krépin Diatta",
    team: "sn",
    position: "DF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "antoine_mendy",
    name: "Antoine Mendy",
    team: "sn",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "abdoulaye_seck",
    name: "Abdoulaye Seck",
    team: "sn",
    position: "DF",
    age: 33,
    status: "confirmed",
  },

  {
    id: "kalidou_koulibaly",
    name: "Kalidou Koulibaly",
    team: "sn",
    position: "DF",
    age: 35,
    status: "confirmed",
  },

  {
    id: "moussa_niakhate",
    name: "Moussa Niakhaté",
    team: "sn",
    position: "DF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "mamadou_sarr",
    name: "Mamadou Sarr",
    team: "sn",
    position: "DF",
    age: 20,
    status: "confirmed",
  },

  {
    id: "el_hadji_malick_diouf",
    name: "El-Hadji Malick Diouf",
    team: "sn",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "ismail_jakobs",
    name: "Ismail Jakobs",
    team: "sn",
    position: "DF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "idrissa_gueye",
    name: "Idrissa Gueye",
    team: "sn",
    position: "MF",
    age: 36,
    status: "confirmed",
  },

  {
    id: "habib_diarra",
    name: "Habib Diarra",
    team: "sn",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "pape_matar_sarr",
    name: "Pape Matar Sarr",
    team: "sn",
    position: "MF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "pape_gueye",
    name: "Pape Gueye",
    team: "sn",
    position: "MF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "lamine_camara",
    name: "Lamine Camara",
    team: "sn",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "pathe_ciss",
    name: "Pathé Ciss",
    team: "sn",
    position: "MF",
    age: 31,
    status: "confirmed",
  },

  {
    id: "bara_ndiaye",
    name: "Bara Ndiaye",
    team: "sn",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "sadio_mane",
    name: "Sadio Mané",
    team: "sn",
    position: "FW",
    age: 34,
    status: "confirmed",
  },

  {
    id: "bamba_dieng",
    name: "Bamba Dieng",
    team: "sn",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "iliman_ndiaye",
    name: "Iliman Ndiaye",
    team: "sn",
    position: "FW",
    age: 26,
    status: "confirmed",
  },

  {
    id: "nicolas_jackson",
    name: "Nicolas Jackson",
    team: "sn",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "assane_diao",
    name: "Assane Diao",
    team: "sn",
    position: "FW",
    age: 20,
    status: "confirmed",
  },

  {
    id: "ibrahim_mbaye",
    name: "Ibrahim Mbaye",
    team: "sn",
    position: "FW",
    age: 18,
    status: "confirmed",
  },

  {
    id: "cherif_ndiaye",
    name: "Chérif Ndiaye",
    team: "sn",
    position: "FW",
    age: 30,
    status: "confirmed",
  },

  {
    id: "ismaila_sarr",
    name: "Ismaïla Sarr",
    team: "sn",
    position: "FW",
    age: 28,
    status: "confirmed",
  },

  // ======================
  // ARGENTINA
  // ======================

  {
    id: "juan_musso",
    name: "Juan Musso",
    team: "ar",
    position: "GK",
    age: 32,
    status: "confirmed",
  },
  {
    id: "geronimo_rulli",
    name: "Gerónimo Rulli",
    team: "ar",
    position: "GK",
    age: 34,
    status: "confirmed",
  },
  {
    id: "emiliano_martinez",
    name: "Emiliano Martínez",
    team: "ar",
    position: "GK",
    age: 34,
    status: "confirmed",
  },

  {
    id: "leonardo_balerdi",
    name: "Leonardo Balerdi",
    team: "ar",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "nicolas_tagliafico",
    name: "Nicolás Tagliafico",
    team: "ar",
    position: "DF",
    age: 34,
    status: "confirmed",
  },

  {
    id: "gonzalo_montiel",
    name: "Gonzalo Montiel",
    team: "ar",
    position: "DF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "lisandro_martinez",
    name: "Lisandro Martínez",
    team: "ar",
    position: "DF",
    age: 28,
    status: "confirmed",
  },

  {
    id: "cristian_romero",
    name: "Cristian Romero",
    team: "ar",
    position: "DF",
    age: 28,
    status: "confirmed",
  },

  {
    id: "nicolas_otamendi",
    name: "Nicolás Otamendi",
    team: "ar",
    position: "DF",
    age: 38,
    status: "confirmed",
  },

  {
    id: "facundo_medina",
    name: "Facundo Medina",
    team: "ar",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "nahuel_molina",
    name: "Nahuel Molina",
    team: "ar",
    position: "DF",
    age: 28,
    status: "confirmed",
  },

  {
    id: "leandro_paredes",
    name: "Leandro Paredes",
    team: "ar",
    position: "MF",
    age: 32,
    status: "confirmed",
  },

  {
    id: "rodrigo_de_paul",
    name: "Rodrigo De Paul",
    team: "ar",
    position: "MF",
    age: 32,
    status: "confirmed",
  },

  {
    id: "valentin_barco",
    name: "Valentín Barco",
    team: "ar",
    position: "MF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "giovani_lo_celso",
    name: "Giovani Lo Celso",
    team: "ar",
    position: "MF",
    age: 30,
    status: "confirmed",
  },

  {
    id: "exequiel_palacios",
    name: "Exequiel Palacios",
    team: "ar",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "alexis_mac_allister",
    name: "Alexis Mac Allister",
    team: "ar",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "enzo_fernandez",
    name: "Enzo Fernández",
    team: "ar",
    position: "MF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "julian_alvarez",
    name: "Julián Álvarez",
    team: "ar",
    position: "FW",
    age: 26,
    status: "confirmed",
  },

  {
    id: "lionel_messi",
    name: "Lionel Messi",
    team: "ar",
    position: "FW",
    age: 39,
    status: "confirmed",
  },

  {
    id: "nico_gonzalez",
    name: "Nico González",
    team: "ar",
    position: "FW",
    age: 28,
    status: "confirmed",
  },

  {
    id: "thiago_almada",
    name: "Thiago Almada",
    team: "ar",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "giuliano_simeone",
    name: "Giuliano Simeone",
    team: "ar",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  { id: "nico_paz", name: "Nico Paz", team: "ar", position: "FW", age: 21, status: "confirmed" },

  {
    id: "jose_manuel_lopez",
    name: "José Manuel López",
    team: "ar",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "lautaro_martinez",
    name: "Lautaro Martínez",
    team: "ar",
    position: "FW",
    age: 29,
    status: "confirmed",
  },

  // ======================
  // ARGÉLIA
  // ======================

  {
    id: "oussama_benbot",
    name: "Oussama Benbot",
    team: "dz",
    position: "GK",
    age: 31,
    status: "confirmed",
  },
  {
    id: "melvin_masstil",
    name: "Melvin Masstil",
    team: "dz",
    position: "GK",
    age: 26,
    status: "confirmed",
  },
  {
    id: "luca_zidane",
    name: "Luca Zidane",
    team: "dz",
    position: "GK",
    age: 28,
    status: "confirmed",
  },

  {
    id: "achraf_abada",
    name: "Achraf Abada",
    team: "dz",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "rayan_ait_nouri",
    name: "Rayan Aït-Nouri",
    team: "dz",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "zinedine_belaid",
    name: "Zinedine Belaïd",
    team: "dz",
    position: "DF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "rafik_belghali",
    name: "Rafik Belghali",
    team: "dz",
    position: "DF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "ramy_bensebaini",
    name: "Ramy Bensebaïni",
    team: "dz",
    position: "DF",
    age: 30,
    status: "confirmed",
  },

  {
    id: "samir_chergui",
    name: "Samir Chergui",
    team: "dz",
    position: "DF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "jaouen_hadjam",
    name: "Jaouen Hadjam",
    team: "dz",
    position: "DF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "aissa_mandi",
    name: "Aïssa Mandi",
    team: "dz",
    position: "DF",
    age: 34,
    status: "confirmed",
  },

  {
    id: "mohamed_amine_tougai",
    name: "Mohamed Amine Tougai",
    team: "dz",
    position: "DF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "houssem_aouar",
    name: "Houssem Aouar",
    team: "dz",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "nabil_bentaleb",
    name: "Nabil Bentaleb",
    team: "dz",
    position: "MF",
    age: 31,
    status: "confirmed",
  },

  {
    id: "hicham_boudaoui",
    name: "Hicham Boudaoui",
    team: "dz",
    position: "MF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "fares_chaibi",
    name: "Farès Chaïbi",
    team: "dz",
    position: "MF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "ibrahim_maza",
    name: "Ibrahim Maza",
    team: "dz",
    position: "MF",
    age: 20,
    status: "confirmed",
  },

  {
    id: "yassine_titraoui",
    name: "Yassine Titraoui",
    team: "dz",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "ramiz_zerrouki",
    name: "Ramiz Zerrouki",
    team: "dz",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "mohamed_amine_amoura",
    name: "Mohamed Amine Amoura",
    team: "dz",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "nadir_benbouali",
    name: "Nadir Benbouali",
    team: "dz",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "adil_boulbina",
    name: "Adil Boulbina",
    team: "dz",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  {
    id: "fares_ghedjemis",
    name: "Farès Ghedjemis",
    team: "dz",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  {
    id: "amine_gouiri",
    name: "Amine Gouiri",
    team: "dz",
    position: "FW",
    age: 26,
    status: "confirmed",
  },

  {
    id: "riyad_mahrez",
    name: "Riyad Mahrez",
    team: "dz",
    position: "FW",
    age: 35,
    status: "confirmed",
  },

  {
    id: "anis_hadj_moussa",
    name: "Anis Hadj Moussa",
    team: "dz",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  // ======================
  // ÁUSTRIA
  // ======================

  {
    id: "alexander_schlager",
    name: "Alexander Schlager",
    team: "at",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "florian_wiegele",
    name: "Florian Wiegele",
    team: "at",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "patrick_pentz",
    name: "Patrick Pentz",
    team: "at",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "david_affengruber",
    name: "David Affengruber",
    team: "at",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "kevin_danso",
    name: "Kevin Danso",
    team: "at",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "stefan_posch",
    name: "Stefan Posch",
    team: "at",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "david_alaba",
    name: "David Alaba",
    team: "at",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "philipp_lienhart",
    name: "Philipp Lienhart",
    team: "at",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "phillipp_mwene",
    name: "Phillipp Mwene",
    team: "at",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "alexander_prass",
    name: "Alexander Prass",
    team: "at",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "marco_friedl",
    name: "Marco Friedl",
    team: "at",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "michael_svoboda",
    name: "Michael Svoboda",
    team: "at",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "xaver_schlager",
    name: "Xaver Schlager",
    team: "at",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "nicolas_seiwald",
    name: "Nicolas Seiwald",
    team: "at",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "marcel_sabitzer",
    name: "Marcel Sabitzer",
    team: "at",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "florian_grillitsch",
    name: "Florian Grillitsch",
    team: "at",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "carney_chukwuemeka",
    name: "Carney Chukwuemeka",
    team: "at",
    position: "MF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "romano_schmid",
    name: "Romano Schmid",
    team: "at",
    position: "MF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "christoph_baumgartner",
    name: "Christoph Baumgartner",
    team: "at",
    position: "MF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "konrad_laimer",
    name: "Konrad Laimer",
    team: "at",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "patrick_wimmer",
    name: "Patrick Wimmer",
    team: "at",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "paul_wanner",
    name: "Paul Wanner",
    team: "at",
    position: "MF",
    age: 19,
    status: "confirmed",
  },

  {
    id: "alessandro_schopf",
    name: "Alessandro Schopf",
    team: "at",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "marko_arnautovic",
    name: "Marko Arnautović",
    team: "at",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "michael_gregoritsch",
    name: "Michael Gregoritsch",
    team: "at",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "sasa_kalajdzic",
    name: "Sasa Kalajdzic",
    team: "at",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  // ======================
  // JORDÂNIA
  // ======================

  {
    id: "yazeed_abu_laila",
    name: "Yazeed Abu Laila",
    team: "jo",
    position: "GK",
    age: 33,
    status: "confirmed",
  },
  {
    id: "abdullah_al_fakhouri",
    name: "Abdullah Al-Fakhouri",
    team: "jo",
    position: "GK",
    age: 25,
    status: "confirmed",
  },
  {
    id: "nour_bani_attiah",
    name: "Nour Bani Attiah",
    team: "jo",
    position: "GK",
    age: 26,
    status: "confirmed",
  },

  {
    id: "abdallah_nasib",
    name: "Abdallah Nasib",
    team: "jo",
    position: "DF",
    age: 31,
    status: "confirmed",
  },

  {
    id: "saed_al_rosan",
    name: "Saed Al-Rosan",
    team: "jo",
    position: "DF",
    age: 28,
    status: "confirmed",
  },

  {
    id: "yazan_al_arab",
    name: "Yazan Al-Arab",
    team: "jo",
    position: "DF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "saleem_obaid",
    name: "Saleem Obaid",
    team: "jo",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "mohammad_abualnadi",
    name: "Mohammad Abualnadi",
    team: "jo",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "husam_abu_dahab",
    name: "Husam Abu Dahab",
    team: "jo",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "ihsan_haddad",
    name: "Ihsan Haddad",
    team: "jo",
    position: "DF",
    age: 31,
    status: "confirmed",
  },

  {
    id: "anas_badawi",
    name: "Anas Badawi",
    team: "jo",
    position: "DF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "mohannad_abu_taha",
    name: "Mohannad Abu Taha",
    team: "jo",
    position: "DF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "mohammad_abu_hashish",
    name: "Mohammad Abu Hashish",
    team: "jo",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "nour_al_rawabdeh",
    name: "Nour Al-Rawabdeh",
    team: "jo",
    position: "MF",
    age: 28,
    status: "confirmed",
  },

  {
    id: "nizar_al_rashdan",
    name: "Nizar Al-Rashdan",
    team: "jo",
    position: "MF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "ibrahim_sadeh",
    name: "Ibrahim Sadeh",
    team: "jo",
    position: "MF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "rajaei_ayed",
    name: "Rajaei Ayed",
    team: "jo",
    position: "MF",
    age: 32,
    status: "confirmed",
  },

  {
    id: "amer_jamous",
    name: "Amer Jamous",
    team: "jo",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "mohammad_al_dawoud",
    name: "Mohammad Al-Dawoud",
    team: "jo",
    position: "MF",
    age: 28,
    status: "confirmed",
  },

  {
    id: "mahmoud_al_mardi",
    name: "Mahmoud Al-Mardi",
    team: "jo",
    position: "FW",
    age: 32,
    status: "confirmed",
  },

  {
    id: "musa_al_taamari",
    name: "Musa Al-Taamari",
    team: "jo",
    position: "FW",
    age: 28,
    status: "confirmed",
  },

  {
    id: "mohammad_abu_zrayq",
    name: "Mohammad Abu Zrayq",
    team: "jo",
    position: "FW",
    age: 28,
    status: "confirmed",
  },

  {
    id: "ali_al_azaizeh",
    name: "Ali Al-Azaizeh",
    team: "jo",
    position: "FW",
    age: 34,
    status: "confirmed",
  },

  {
    id: "ibrahim_sabra",
    name: "Ibrahim Sabra",
    team: "jo",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  { id: "ali_olwan", name: "Ali Olwan", team: "jo", position: "FW", age: 25, status: "confirmed" },

  // ======================
  // COLÔMBIA
  // ======================

  {
    id: "camilo_vargas",
    name: "Camilo Vargas",
    team: "co",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "alvaro_montero",
    name: "Álvaro Montero",
    team: "co",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "david_ospina",
    name: "David Ospina",
    team: "co",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "davinson_sanchez",
    name: "Davinson Sánchez",
    team: "co",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "jhon_lucumi",
    name: "Jhon Lucumí",
    team: "co",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "yerry_mina",
    name: "Yerry Mina",
    team: "co",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "daniel_munoz",
    name: "Daniel Muñoz",
    team: "co",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "willer_ditta",
    name: "Willer Ditta",
    team: "co",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "santiago_arias",
    name: "Santiago Arias",
    team: "co",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "johan_mojica",
    name: "Johan Mojica",
    team: "co",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "deiver_machado",
    name: "Deiver Machado",
    team: "co",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "richard_rios",
    name: "Richard Ríos",
    team: "co",
    position: "MF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "jefferson_lerma",
    name: "Jefferson Lerma",
    team: "co",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "kevin_castano",
    name: "Kevin Castaño",
    team: "co",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "gustavo_puerta",
    name: "Gustavo Puerta",
    team: "co",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "jhon_arias",
    name: "Jhon Arias",
    team: "co",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "jorge_carrascal",
    name: "Jorge Carrascal",
    team: "co",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "juan_portilla",
    name: "Juan Portilla",
    team: "co",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "juan_quintero",
    name: "Juan Quintero",
    team: "co",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "james_rodriguez",
    name: "James Rodríguez",
    team: "co",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "jaminton_campaz",
    name: "Jaminton Campaz",
    team: "co",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "cucho_hernandez",
    name: "Cucho Hernández",
    team: "co",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "luis_diaz",
    name: "Luis Díaz",
    team: "co",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  // diferente do uruguaio do Inter Miami
  {
    id: "luis_suarez_col",
    name: "Luis Suárez",
    team: "co",
    position: "FW",
    age: 28,
    status: "confirmed",
  },

  {
    id: "andres_gomez",
    name: "Andrés Gómez",
    team: "co",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  {
    id: "jhon_cordoba",
    name: "Jhon Córdoba",
    team: "co",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  // ======================
  // PORTUGAL
  // ======================

  {
    id: "diogo_costa",
    name: "Diogo Costa",
    team: "pt",
    position: "GK",
    age: 25,
    status: "confirmed",
  },
  {
    id: "jose_sa",
    name: "José Sá",
    team: "pt",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "rui_silva",
    name: "Rui Silva",
    team: "pt",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "ricardo_velho",
    name: "Ricardo Velho",
    team: "pt",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "diogo_dalot",
    name: "Diogo Dalot",
    team: "pt",
    position: "DF",
    age: 26,
    status: "confirmed",
  },

  // Matheus Nunes veio listado como defensor,
  // mas faz mais sentido no projeto manter MF
  {
    id: "matheus_nunes",
    name: "Matheus Nunes",
    team: "pt",
    position: "MF",
    age: 26,
    status: "confirmed",
  },

  {
    id: "nelson_semedo",
    name: "Nelson Semedo",
    team: "pt",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "joao_cancelo",
    name: "João Cancelo",
    team: "pt",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "nuno_mendes",
    name: "Nuno Mendes",
    team: "pt",
    position: "DF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "goncalo_inacio",
    name: "Gonçalo Inácio",
    team: "pt",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "renato_veiga",
    name: "Renato Veiga",
    team: "pt",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "ruben_dias",
    name: "Ruben Dias",
    team: "pt",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "tomas_araujo",
    name: "Tomás Araújo",
    team: "pt",
    position: "DF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "ruben_neves",
    name: "Ruben Neves",
    team: "pt",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "samu_costa",
    name: "Samu Costa",
    team: "pt",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "joao_neves",
    name: "João Neves",
    team: "pt",
    position: "MF",
    age: 20,
    status: "confirmed",
  },

  {
    id: "vitinha",
    name: "Vitinha",
    team: "pt",
    position: "MF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "bruno_fernandes",
    name: "Bruno Fernandes",
    team: "pt",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "bernardo_silva",
    name: "Bernardo Silva",
    team: "pt",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "joao_felix",
    name: "João Félix",
    team: "pt",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "francisco_trincao",
    name: "Francisco Trincão",
    team: "pt",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "francisco_conceicao",
    name: "Francisco Conceição",
    team: "pt",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  {
    id: "pedro_neto",
    name: "Pedro Neto",
    team: "pt",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "rafael_leao",
    name: "Rafael Leão",
    team: "pt",
    position: "FW",
    age: 26,
    status: "confirmed",
  },

  {
    id: "goncalo_guedes",
    name: "Gonçalo Guedes",
    team: "pt",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "goncalo_ramos",
    name: "Gonçalo Ramos",
    team: "pt",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  {
    id: "cristiano_ronaldo",
    name: "Cristiano Ronaldo",
    team: "pt",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  // ======================
  // RD CONGO
  // ======================

  {
    id: "matthieu_epolo",
    name: "Matthieu Epolo",
    team: "cd",
    position: "GK",
    age: 21,
    status: "confirmed",
  },
  {
    id: "timothy_fayulu",
    name: "Timothy Fayulu",
    team: "cd",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "lionel_mpasi",
    name: "Lionel Mpasi",
    team: "cd",
    position: "GK",
    age: null,
    status: "confirmed",
  },

  {
    id: "dylan_batubinsika",
    name: "Dylan Batubinsika",
    team: "cd",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  // Aaron Tshibola veio listado como defensor,
  // mas normalmente atua no meio. Mantendo MF.
  {
    id: "aaron_tshibola",
    name: "Aaron Tshibola",
    team: "cd",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "gedoon_kalulu",
    name: "Gedoon Kalulu",
    team: "cd",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "steve_kapuadi",
    name: "Steve Kapuadi",
    team: "cd",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "joris_kayembe",
    name: "Joris Kayembe",
    team: "cd",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "arthur_masuaku",
    name: "Arthur Masuaku",
    team: "cd",
    position: "DF",
    age: null,
    status: "confirmed",
  },
  {
    id: "chancel_mbemba",
    name: "Chancel Mbemba",
    team: "cd",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "axel_tuanzebe",
    name: "Axel Tuanzebe",
    team: "cd",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "aaron_wan_bissaka",
    name: "Aaron Wan-Bissaka",
    team: "cd",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "theo_bongonda",
    name: "Theo Bongonda",
    team: "cd",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "brian_cipenga",
    name: "Brian Cipenga",
    team: "cd",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "meshack_elia",
    name: "Meshack Elia",
    team: "cd",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "gael_kakuta",
    name: "Gael Kakuta",
    team: "cd",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "edo_kayembe",
    name: "Edo Kayembe",
    team: "cd",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "nathanael_mbuku",
    name: "Nathanael Mbuku",
    team: "cd",
    position: "MF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "samuel_moutoussamy",
    name: "Samuel Moutoussamy",
    team: "cd",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "ngalayel_mukau",
    name: "Ngal'ayel Mukau",
    team: "cd",
    position: "MF",
    age: 20,
    status: "confirmed",
  },

  {
    id: "charles_pickel",
    name: "Charles Pickel",
    team: "cd",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "noah_sadiki",
    name: "Noah Sadiki",
    team: "cd",
    position: "MF",
    age: 20,
    status: "confirmed",
  },

  {
    id: "cedric_bakambu",
    name: "Cedric Bakambu",
    team: "cd",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "simon_banza",
    name: "Simon Banza",
    team: "cd",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "fiston_mayele",
    name: "Fiston Mayele",
    team: "cd",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "yoane_wissa",
    name: "Yoane Wissa",
    team: "cd",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  // ======================
  // UZBEQUISTÃO
  // ======================

  {
    id: "utkir_yusupov",
    name: "Utkir Yusupov",
    team: "uz",
    position: "GK",
    age: 34,
    status: "confirmed",
  },
  {
    id: "botirali_ergashev",
    name: "Botirali Ergashev",
    team: "uz",
    position: "GK",
    age: 29,
    status: "confirmed",
  },
  {
    id: "abduvokhid_nematov",
    name: "Abduvokhid Nematov",
    team: "uz",
    position: "GK",
    age: 24,
    status: "confirmed",
  },

  {
    id: "abdukodir_khusanov",
    name: "Abdukodir Khusanov",
    team: "uz",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "khozhiakbar_alizhonov",
    name: "Khozhiakbar Alizhonov",
    team: "uz",
    position: "DF",
    age: 28,
    status: "confirmed",
  },

  {
    id: "farrukh_sayfiev",
    name: "Farrukh Sayfiev",
    team: "uz",
    position: "DF",
    age: 34,
    status: "confirmed",
  },

  {
    id: "rustam_ashurmatov",
    name: "Rustam Ashurmatov",
    team: "uz",
    position: "DF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "sherzod_nasrullaev",
    name: "Sherzod Nasrullaev",
    team: "uz",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "umar_eshmurodov",
    name: "Umar Eshmurodov",
    team: "uz",
    position: "DF",
    age: 32,
    status: "confirmed",
  },

  {
    id: "avazbek_ulmasaliev",
    name: "Avazbek Ulmasaliev",
    team: "uz",
    position: "DF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "jakhongir_urozov",
    name: "Jakhongir Urozov",
    team: "uz",
    position: "DF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "bekhruz_karimov",
    name: "Bekhruz Karimov",
    team: "uz",
    position: "DF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "abdulla_abdullaev",
    name: "Abdulla Abdullaev",
    team: "uz",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "akmal_mozgovoy",
    name: "Akmal Mozgovoy",
    team: "uz",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "otabek_shukurov",
    name: "Otabek Shukurov",
    team: "uz",
    position: "MF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "jamshid_iskanderov",
    name: "Jamshid Iskanderov",
    team: "uz",
    position: "MF",
    age: 31,
    status: "confirmed",
  },

  {
    id: "odildzhon_khamrobekov",
    name: "Odildzhon Khamrobekov",
    team: "uz",
    position: "MF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "jaloliddin_masharipov",
    name: "Jaloliddin Masharipov",
    team: "uz",
    position: "MF",
    age: 32,
    status: "confirmed",
  },

  {
    id: "aziz_ganiev",
    name: "Aziz Ganiev",
    team: "uz",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "sherzod_esanov",
    name: "Sherzod Esanov",
    team: "uz",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "abbosbek_fayzullaev",
    name: "Abbosbek Fayzullaev",
    team: "uz",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "eldor_shomurodov",
    name: "Eldor Shomurodov",
    team: "uz",
    position: "FW",
    age: 31,
    status: "confirmed",
  },

  {
    id: "igor_sergeev",
    name: "Igor Sergeev",
    team: "uz",
    position: "FW",
    age: 32,
    status: "confirmed",
  },

  {
    id: "azizbek_amanov",
    name: "Azizbek Amanov",
    team: "uz",
    position: "FW",
    age: 28,
    status: "confirmed",
  },

  {
    id: "oston_urunov",
    name: "Oston Urunov",
    team: "uz",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "dostonbek_khamdamov",
    name: "Dostonbek Khamdamov",
    team: "uz",
    position: "FW",
    age: 29,
    status: "confirmed",
  },

  // ======================
  // CROÁCIA
  // ======================

  {
    id: "dominik_livakovic",
    name: "Dominik Livakovic",
    team: "hr",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "dominik_kotarski",
    name: "Dominik Kotarski",
    team: "hr",
    position: "GK",
    age: 25,
    status: "confirmed",
  },
  {
    id: "ivor_pandur",
    name: "Ivor Pandur",
    team: "hr",
    position: "GK",
    age: 25,
    status: "confirmed",
  },

  {
    id: "josko_gvardiol",
    name: "Josko Gvardiol",
    team: "hr",
    position: "DF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "duje_caleta_car",
    name: "Duje Caleta-Car",
    team: "hr",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "josip_sutalo",
    name: "Josip Sutalo",
    team: "hr",
    position: "DF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "josip_stanisic",
    name: "Josip Stanisic",
    team: "hr",
    position: "DF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "marin_pongracic",
    name: "Marin Pongracic",
    team: "hr",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "martin_erlic",
    name: "Martin Erlic",
    team: "hr",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "luka_vuskovic",
    name: "Luka Vuskovic",
    team: "hr",
    position: "DF",
    age: 18,
    status: "confirmed",
  },

  {
    id: "luka_modric",
    name: "Luka Modric",
    team: "hr",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "mateo_kovacic",
    name: "Mateo Kovacic",
    team: "hr",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "mario_pasalic",
    name: "Mario Pasalic",
    team: "hr",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "nikola_vlasic",
    name: "Nikola Vlasic",
    team: "hr",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "luka_sucic",
    name: "Luka Sucic",
    team: "hr",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "martin_baturina",
    name: "Martin Baturina",
    team: "hr",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "kristijan_jakic",
    name: "Kristijan Jakic",
    team: "hr",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "petar_sucic",
    name: "Petar Sucic",
    team: "hr",
    position: "MF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "nikola_moro",
    name: "Nikola Moro",
    team: "hr",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "toni_fruk",
    name: "Toni Fruk",
    team: "hr",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "ivan_perisic",
    name: "Ivan Perisic",
    team: "hr",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "andrej_kramaric",
    name: "Andrej Kramaric",
    team: "hr",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "ante_budimir",
    name: "Ante Budimir",
    team: "hr",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "marco_pasalic",
    name: "Marco Pasalic",
    team: "hr",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  {
    id: "petar_musa",
    name: "Petar Musa",
    team: "hr",
    position: "FW",
    age: 27,
    status: "confirmed",
  },

  {
    id: "igor_matanovic",
    name: "Igor Matanovic",
    team: "hr",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  // ======================
  // GANA
  // ======================

  {
    id: "joseph_anang",
    name: "Joseph Anang",
    team: "gh",
    position: "GK",
    age: 25,
    status: "confirmed",
  },
  {
    id: "benjamin_asare",
    name: "Benjamin Asare",
    team: "gh",
    position: "GK",
    age: 32,
    status: "confirmed",
  },
  {
    id: "lawrence_ati_zigi",
    name: "Lawrence Ati-Zigi",
    team: "gh",
    position: "GK",
    age: 29,
    status: "confirmed",
  },

  {
    id: "jonas_adjetey",
    name: "Jonas Adjetey",
    team: "gh",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "derrick_luckassen",
    name: "Derrick Luckassen",
    team: "gh",
    position: "DF",
    age: 30,
    status: "confirmed",
  },

  {
    id: "gideon_mensah",
    name: "Gideon Mensah",
    team: "gh",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "abdul_mumin",
    name: "Abdul Mumin",
    team: "gh",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "jerome_opoku",
    name: "Jerome Opoku",
    team: "gh",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "kojo_oppong_preprah",
    name: "Kojo Oppong Preprah",
    team: "gh",
    position: "DF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "baba_abdul_rahman",
    name: "Baba Abdul Rahman",
    team: "gh",
    position: "DF",
    age: 31,
    status: "confirmed",
  },

  {
    id: "alidu_seidu",
    name: "Alidu Seidu",
    team: "gh",
    position: "DF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "marvin_senaya",
    name: "Marvin Senaya",
    team: "gh",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "augustine_boakye",
    name: "Augustine Boakye",
    team: "gh",
    position: "MF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "abdul_fatawu_issahaku",
    name: "Abdul Fatawu Issahaku",
    team: "gh",
    position: "MF",
    age: 21,
    status: "confirmed",
  },

  {
    id: "elisha_owusu",
    name: "Elisha Owusu",
    team: "gh",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "thomas_partey",
    name: "Thomas Partey",
    team: "gh",
    position: "MF",
    age: 32,
    status: "confirmed",
  },

  {
    id: "kwasi_sibo",
    name: "Kwasi Sibo",
    team: "gh",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "kamal_deen_sulemana",
    name: "Kamal Deen Sulemana",
    team: "gh",
    position: "MF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "caleb_yirenkyi",
    name: "Caleb Yirenkyi",
    team: "gh",
    position: "MF",
    age: 19,
    status: "confirmed",
  },

  {
    id: "principe_kwabena_adu",
    name: "Prince Kwabena Adu",
    team: "gh",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  {
    id: "jordan_ayew",
    name: "Jordan Ayew",
    team: "gh",
    position: "FW",
    age: 34,
    status: "confirmed",
  },

  {
    id: "christopher_bonsu_baah",
    name: "Christopher Bonsu Baah",
    team: "gh",
    position: "FW",
    age: 20,
    status: "confirmed",
  },

  {
    id: "ernest_nuamah",
    name: "Ernest Nuamah",
    team: "gh",
    position: "FW",
    age: 22,
    status: "confirmed",
  },

  {
    id: "antoine_semenyo",
    name: "Antoine Semenyo",
    team: "gh",
    position: "FW",
    age: 25,
    status: "confirmed",
  },

  {
    id: "brandon_thomas_asante",
    name: "Brandon Thomas-Asante",
    team: "gh",
    position: "FW",
    age: 27,
    status: "confirmed",
  },

  {
    id: "inaki_williams",
    name: "Iñaki Williams",
    team: "gh",
    position: "FW",
    age: 31,
    status: "confirmed",
  },

  // ======================
  // INGLATERRA
  // ======================

  {
    id: "jordan_pickford",
    name: "Jordan Pickford",
    team: "gb-eng",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "dean_henderson",
    name: "Dean Henderson",
    team: "gb-eng",
    position: "GK",
    age: null,
    status: "confirmed",
  },
  {
    id: "james_trafford",
    name: "James Trafford",
    team: "gb-eng",
    position: "GK",
    age: 22,
    status: "confirmed",
  },

  {
    id: "reece_james",
    name: "Reece James",
    team: "gb-eng",
    position: "DF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "ezri_konsa",
    name: "Ezri Konsa",
    team: "gb-eng",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "jarell_quansah",
    name: "Jarell Quansah",
    team: "gb-eng",
    position: "DF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "john_stones",
    name: "John Stones",
    team: "gb-eng",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "marc_guehi",
    name: "Marc Guehi",
    team: "gb-eng",
    position: "DF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "dan_burn",
    name: "Dan Burn",
    team: "gb-eng",
    position: "DF",
    age: null,
    status: "confirmed",
  },

  {
    id: "nico_oreilly",
    name: "Nico O'Reilly",
    team: "gb-eng",
    position: "DF",
    age: 20,
    status: "confirmed",
  },

  {
    id: "djed_spence",
    name: "Djed Spence",
    team: "gb-eng",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "tino_livramento",
    name: "Tino Livramento",
    team: "gb-eng",
    position: "DF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "declan_rice",
    name: "Declan Rice",
    team: "gb-eng",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "elliot_anderson",
    name: "Elliot Anderson",
    team: "gb-eng",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "kobbie_mainoo",
    name: "Kobbie Mainoo",
    team: "gb-eng",
    position: "MF",
    age: 20,
    status: "confirmed",
  },

  {
    id: "jordan_henderson",
    name: "Jordan Henderson",
    team: "gb-eng",
    position: "MF",
    age: null,
    status: "confirmed",
  },

  {
    id: "morgan_rogers",
    name: "Morgan Rogers",
    team: "gb-eng",
    position: "MF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "jude_bellingham",
    name: "Jude Bellingham",
    team: "gb-eng",
    position: "MF",
    age: 22,
    status: "confirmed",
  },

  {
    id: "eberechi_eze",
    name: "Eberechi Eze",
    team: "gb-eng",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "harry_kane",
    name: "Harry Kane",
    team: "gb-eng",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "ivan_toney",
    name: "Ivan Toney",
    team: "gb-eng",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "ollie_watkins",
    name: "Ollie Watkins",
    team: "gb-eng",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "bukayo_saka",
    name: "Bukayo Saka",
    team: "gb-eng",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  {
    id: "marcus_rashford",
    name: "Marcus Rashford",
    team: "gb-eng",
    position: "FW",
    age: null,
    status: "confirmed",
  },

  {
    id: "anthony_gordon",
    name: "Anthony Gordon",
    team: "gb-eng",
    position: "FW",
    age: 24,
    status: "confirmed",
  },

  {
    id: "noni_madueke",
    name: "Noni Madueke",
    team: "gb-eng",
    position: "FW",
    age: 23,
    status: "confirmed",
  },

  // ======================
  // PANAMÁ
  // ======================

  {
    id: "orlando_mosquera",
    name: "Orlando Mosquera",
    team: "pa",
    position: "GK",
    age: 30,
    status: "confirmed",
  },
  {
    id: "luis_mejia",
    name: "Luis Mejía",
    team: "pa",
    position: "GK",
    age: 34,
    status: "confirmed",
  },
  {
    id: "cesar_samudio",
    name: "César Samudio",
    team: "pa",
    position: "GK",
    age: 31,
    status: "confirmed",
  },

  {
    id: "cesar_blackman",
    name: "César Blackman",
    team: "pa",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "jorge_gutierrez",
    name: "Jorge Gutiérrez",
    team: "pa",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "amir_murillo",
    name: "Amir Murillo",
    team: "pa",
    position: "DF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "fidel_escobar",
    name: "Fidel Escobar",
    team: "pa",
    position: "DF",
    age: 30,
    status: "confirmed",
  },

  {
    id: "andres_andrade",
    name: "Andrés Andrade",
    team: "pa",
    position: "DF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "edgardo_farina",
    name: "Edgardo Fariña",
    team: "pa",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "jose_cordoba",
    name: "José Córdoba",
    team: "pa",
    position: "DF",
    age: 24,
    status: "confirmed",
  },

  {
    id: "eric_davis",
    name: "Eric Davis",
    team: "pa",
    position: "DF",
    age: 34,
    status: "confirmed",
  },

  {
    id: "jiovany_ramos",
    name: "Jiovany Ramos",
    team: "pa",
    position: "DF",
    age: 28,
    status: "confirmed",
  },

  {
    id: "roderick_miller",
    name: "Roderick Miller",
    team: "pa",
    position: "DF",
    age: 33,
    status: "confirmed",
  },

  {
    id: "anibal_godoy",
    name: "Aníbal Godoy",
    team: "pa",
    position: "MF",
    age: 35,
    status: "confirmed",
  },

  {
    id: "adalberto_carrasquilla",
    name: "Adalberto Carrasquilla",
    team: "pa",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "carlos_harvey",
    name: "Carlos Harvey",
    team: "pa",
    position: "MF",
    age: 25,
    status: "confirmed",
  },

  {
    id: "cristian_martinez",
    name: "Cristian Martínez",
    team: "pa",
    position: "MF",
    age: 28,
    status: "confirmed",
  },

  {
    id: "jose_luis_rodriguez",
    name: "José Luis Rodríguez",
    team: "pa",
    position: "MF",
    age: 27,
    status: "confirmed",
  },

  {
    id: "cesar_yanis",
    name: "César Yanis",
    team: "pa",
    position: "MF",
    age: 29,
    status: "confirmed",
  },

  {
    id: "yoel_barcenas",
    name: "Yoel Bárcenas",
    team: "pa",
    position: "MF",
    age: 32,
    status: "confirmed",
  },

  {
    id: "alberto_quintero",
    name: "Alberto Quintero",
    team: "pa",
    position: "MF",
    age: 38,
    status: "confirmed",
  },

  {
    id: "azarias_londono",
    name: "Azarías Londoño",
    team: "pa",
    position: "MF",
    age: 23,
    status: "confirmed",
  },

  {
    id: "ismael_diaz",
    name: "Ismael Díaz",
    team: "pa",
    position: "FW",
    age: 28,
    status: "confirmed",
  },

  {
    id: "cecilio_waterman",
    name: "Cecilio Waterman",
    team: "pa",
    position: "FW",
    age: 34,
    status: "confirmed",
  },

  {
    id: "jose_fajardo",
    name: "José Fajardo",
    team: "pa",
    position: "FW",
    age: 32,
    status: "confirmed",
  },

  {
    id: "tomas_rodriguez",
    name: "Tomás Rodríguez",
    team: "pa",
    position: "FW",
    age: 26,
    status: "confirmed",
  },
];
