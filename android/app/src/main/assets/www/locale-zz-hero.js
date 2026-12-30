'use strict';
// Hero clusters widget and LibreHardwareMonitor sensor picker. See docs/DEVELOPMENT.md for the locale checks.
window.PhoneBoxLocaleData = Object.assign(pbNightMerge(window.PhoneBoxLocaleData || {}, {
  "en": {
    "strings": {
      "s.lhm.search": "Search sensors",
      "s.lhm.loading": "Loading sensors…",
      "s.lhm.unavailable": "LibreHardwareMonitor is not available. Start its web server on this computer.",
      "s.lhm.empty": "No matching sensors",
      "s.lhm.none": "None",
      "s.lhm.other": "Other"
    },
    "catalog": {
      "Hero clusters": "Hero clusters",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.",
      "CPU fan sensor": "CPU fan sensor",
      "CPU fan speed": "CPU fan speed",
      "Control %": "Control %",
      "RPM": "RPM",
      "CPU fan maximum RPM": "CPU fan maximum RPM",
      "AIO pump sensor": "AIO pump sensor",
      "AIO pump speed": "AIO pump speed",
      "AIO pump maximum RPM": "AIO pump maximum RPM",
      "GPU fan speed": "GPU fan speed",
      "GPU fan from PhoneBox": "GPU fan from PhoneBox",
      "GPU fan sensor": "GPU fan sensor",
      "GPU fan maximum RPM": "GPU fan maximum RPM"
    }
  },
  "tr": {
    "strings": {
      "s.lhm.search": "Sensör ara",
      "s.lhm.loading": "Sensörler yükleniyor…",
      "s.lhm.unavailable": "LibreHardwareMonitor yok. Bu bilgisayarda web sunucusunu başlatın.",
      "s.lhm.empty": "Eşleşen sensör yok",
      "s.lhm.none": "Yok",
      "s.lhm.other": "Diğer"
    },
    "catalog": {
      "Hero clusters": "Gösterge kümeleri",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "CPU ve GPU için araç göstergesi kümeleri: yük, sıcaklık, fanlar ve AIO pompası.",
      "CPU fan sensor": "CPU fan sensörü",
      "CPU fan speed": "CPU fan hızı",
      "Control %": "Kontrol %",
      "RPM": "RPM",
      "CPU fan maximum RPM": "CPU fan azami RPM",
      "AIO pump sensor": "AIO pompa sensörü",
      "AIO pump speed": "AIO pompa hızı",
      "AIO pump maximum RPM": "AIO pompa azami RPM",
      "GPU fan speed": "GPU fan hızı",
      "GPU fan from PhoneBox": "PhoneBox GPU fanı",
      "GPU fan sensor": "GPU fan sensörü",
      "GPU fan maximum RPM": "GPU fan azami RPM"
    },
    "panel": {
      "CPU LOAD": "CPU YÜKÜ",
      "GPU LOAD": "GPU YÜKÜ",
      "CPU TEMP": "CPU SICAKLIK",
      "GPU TEMP": "GPU SICAKLIK",
      "CPU FAN": "CPU FAN",
      "GPU FAN": "GPU FAN",
      "AIO PUMP": "AIO POMPA"
    }
  },
  "de": {
    "strings": {
      "s.lhm.search": "Sensoren suchen",
      "s.lhm.loading": "Sensoren werden geladen…",
      "s.lhm.unavailable": "LibreHardwareMonitor ist nicht verfügbar. Starten Sie den Webserver auf diesem Computer.",
      "s.lhm.empty": "Keine passenden Sensoren",
      "s.lhm.none": "Keine",
      "s.lhm.other": "Sonstige"
    },
    "catalog": {
      "Hero clusters": "Hero-Cluster",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "CPU- und GPU-Cluster wie im Auto: Last, Temperatur, Lüfter und die AIO-Pumpe.",
      "CPU fan sensor": "CPU-Lüftersensor",
      "CPU fan speed": "CPU-Lüfterdrehzahl",
      "Control %": "Steuerung %",
      "RPM": "U/min",
      "CPU fan maximum RPM": "Maximale CPU-Lüfterdrehzahl",
      "AIO pump sensor": "AIO-Pumpensensor",
      "AIO pump speed": "AIO-Pumpendrehzahl",
      "AIO pump maximum RPM": "Maximale AIO-Pumpendrehzahl",
      "GPU fan speed": "GPU-Lüfterdrehzahl",
      "GPU fan from PhoneBox": "GPU-Lüfter von PhoneBox",
      "GPU fan sensor": "GPU-Lüftersensor",
      "GPU fan maximum RPM": "Maximale GPU-Lüfterdrehzahl"
    },
    "panel": {
      "CPU LOAD": "CPU-LAST",
      "GPU LOAD": "GPU-LAST",
      "CPU TEMP": "CPU-TEMP",
      "GPU TEMP": "GPU-TEMP",
      "CPU FAN": "CPU-LÜFTER",
      "GPU FAN": "GPU-LÜFTER",
      "AIO PUMP": "AIO-PUMPE"
    }
  },
  "fr": {
    "strings": {
      "s.lhm.search": "Rechercher des capteurs",
      "s.lhm.loading": "Chargement des capteurs…",
      "s.lhm.unavailable": "LibreHardwareMonitor n’est pas disponible. Démarrez son serveur web sur cet ordinateur.",
      "s.lhm.empty": "Aucun capteur correspondant",
      "s.lhm.none": "Aucun",
      "s.lhm.other": "Autre"
    },
    "catalog": {
      "Hero clusters": "Clusters héro",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "Clusters CPU et GPU façon tableau de bord : charge, température, ventilateurs et pompe AIO.",
      "CPU fan sensor": "Capteur du ventilateur CPU",
      "CPU fan speed": "Vitesse du ventilateur CPU",
      "Control %": "Contrôle %",
      "RPM": "tr/min",
      "CPU fan maximum RPM": "Régime max. du ventilateur CPU",
      "AIO pump sensor": "Capteur de la pompe AIO",
      "AIO pump speed": "Vitesse de la pompe AIO",
      "AIO pump maximum RPM": "Régime max. de la pompe AIO",
      "GPU fan speed": "Vitesse du ventilateur GPU",
      "GPU fan from PhoneBox": "Ventilateur GPU de PhoneBox",
      "GPU fan sensor": "Capteur du ventilateur GPU",
      "GPU fan maximum RPM": "Régime max. du ventilateur GPU"
    },
    "panel": {
      "CPU LOAD": "CHARGE CPU",
      "GPU LOAD": "CHARGE GPU",
      "CPU TEMP": "TEMP. CPU",
      "GPU TEMP": "TEMP. GPU",
      "CPU FAN": "VENTIL. CPU",
      "GPU FAN": "VENTIL. GPU",
      "AIO PUMP": "POMPE AIO"
    }
  },
  "es": {
    "strings": {
      "s.lhm.search": "Buscar sensores",
      "s.lhm.loading": "Cargando sensores…",
      "s.lhm.unavailable": "LibreHardwareMonitor no está disponible. Inicia su servidor web en este equipo.",
      "s.lhm.empty": "No hay sensores coincidentes",
      "s.lhm.none": "Ninguno",
      "s.lhm.other": "Otros"
    },
    "catalog": {
      "Hero clusters": "Grupos principales",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "Grupos de CPU y GPU tipo salpicadero: carga, temperatura, ventiladores y bomba AIO.",
      "CPU fan sensor": "Sensor del ventilador de CPU",
      "CPU fan speed": "Velocidad del ventilador de CPU",
      "Control %": "Control %",
      "RPM": "RPM",
      "CPU fan maximum RPM": "RPM máximas del ventilador de CPU",
      "AIO pump sensor": "Sensor de la bomba AIO",
      "AIO pump speed": "Velocidad de la bomba AIO",
      "AIO pump maximum RPM": "RPM máximas de la bomba AIO",
      "GPU fan speed": "Velocidad del ventilador de GPU",
      "GPU fan from PhoneBox": "Ventilador de GPU de PhoneBox",
      "GPU fan sensor": "Sensor del ventilador de GPU",
      "GPU fan maximum RPM": "RPM máximas del ventilador de GPU"
    },
    "panel": {
      "CPU LOAD": "CARGA CPU",
      "GPU LOAD": "CARGA GPU",
      "CPU TEMP": "TEMP. CPU",
      "GPU TEMP": "TEMP. GPU",
      "CPU FAN": "VENT. CPU",
      "GPU FAN": "VENT. GPU",
      "AIO PUMP": "BOMBA AIO"
    }
  },
  "it": {
    "strings": {
      "s.lhm.search": "Cerca sensori",
      "s.lhm.loading": "Caricamento sensori…",
      "s.lhm.unavailable": "LibreHardwareMonitor non è disponibile. Avvia il suo server web su questo computer.",
      "s.lhm.empty": "Nessun sensore corrispondente",
      "s.lhm.none": "Nessuno",
      "s.lhm.other": "Altro"
    },
    "catalog": {
      "Hero clusters": "Cluster principali",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "Cluster CPU e GPU da cruscotto: carico, temperatura, ventole e pompa AIO.",
      "CPU fan sensor": "Sensore ventola CPU",
      "CPU fan speed": "Velocità ventola CPU",
      "Control %": "Controllo %",
      "RPM": "giri/min",
      "CPU fan maximum RPM": "Giri massimi ventola CPU",
      "AIO pump sensor": "Sensore pompa AIO",
      "AIO pump speed": "Velocità pompa AIO",
      "AIO pump maximum RPM": "Giri massimi pompa AIO",
      "GPU fan speed": "Velocità ventola GPU",
      "GPU fan from PhoneBox": "Ventola GPU da PhoneBox",
      "GPU fan sensor": "Sensore ventola GPU",
      "GPU fan maximum RPM": "Giri massimi ventola GPU"
    },
    "panel": {
      "CPU LOAD": "CARICO CPU",
      "GPU LOAD": "CARICO GPU",
      "CPU TEMP": "TEMP. CPU",
      "GPU TEMP": "TEMP. GPU",
      "CPU FAN": "VENTOLA CPU",
      "GPU FAN": "VENTOLA GPU",
      "AIO PUMP": "POMPA AIO"
    }
  },
  "pt": {
    "strings": {
      "s.lhm.search": "Pesquisar sensores",
      "s.lhm.loading": "A carregar sensores…",
      "s.lhm.unavailable": "O LibreHardwareMonitor não está disponível. Inicie o servidor web neste computador.",
      "s.lhm.empty": "Nenhum sensor correspondente",
      "s.lhm.none": "Nenhum",
      "s.lhm.other": "Outro"
    },
    "catalog": {
      "Hero clusters": "Conjuntos principais",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "Conjuntos de CPU e GPU tipo tablier: carga, temperatura, ventoinhas e bomba AIO.",
      "CPU fan sensor": "Sensor da ventoinha do CPU",
      "CPU fan speed": "Velocidade da ventoinha do CPU",
      "Control %": "Controlo %",
      "RPM": "RPM",
      "CPU fan maximum RPM": "RPM máximas da ventoinha do CPU",
      "AIO pump sensor": "Sensor da bomba AIO",
      "AIO pump speed": "Velocidade da bomba AIO",
      "AIO pump maximum RPM": "RPM máximas da bomba AIO",
      "GPU fan speed": "Velocidade da ventoinha do GPU",
      "GPU fan from PhoneBox": "Ventoinha do GPU do PhoneBox",
      "GPU fan sensor": "Sensor da ventoinha do GPU",
      "GPU fan maximum RPM": "RPM máximas da ventoinha do GPU"
    },
    "panel": {
      "CPU LOAD": "CARGA CPU",
      "GPU LOAD": "CARGA GPU",
      "CPU TEMP": "TEMP. CPU",
      "GPU TEMP": "TEMP. GPU",
      "CPU FAN": "VENT. CPU",
      "GPU FAN": "VENT. GPU",
      "AIO PUMP": "BOMBA AIO"
    }
  },
  "pt-BR": {
    "strings": {
      "s.lhm.search": "Pesquisar sensores",
      "s.lhm.loading": "Carregando sensores…",
      "s.lhm.unavailable": "O LibreHardwareMonitor não está disponível. Inicie o servidor web neste computador.",
      "s.lhm.empty": "Nenhum sensor correspondente",
      "s.lhm.none": "Nenhum",
      "s.lhm.other": "Outro"
    },
    "catalog": {
      "Hero clusters": "Conjuntos principais",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "Conjuntos de CPU e GPU estilo painel: carga, temperatura, ventoinhas e bomba AIO.",
      "CPU fan sensor": "Sensor da ventoinha da CPU",
      "CPU fan speed": "Velocidade da ventoinha da CPU",
      "Control %": "Controle %",
      "RPM": "RPM",
      "CPU fan maximum RPM": "RPM máximas da ventoinha da CPU",
      "AIO pump sensor": "Sensor da bomba AIO",
      "AIO pump speed": "Velocidade da bomba AIO",
      "AIO pump maximum RPM": "RPM máximas da bomba AIO",
      "GPU fan speed": "Velocidade da ventoinha da GPU",
      "GPU fan from PhoneBox": "Ventoinha da GPU do PhoneBox",
      "GPU fan sensor": "Sensor da ventoinha da GPU",
      "GPU fan maximum RPM": "RPM máximas da ventoinha da GPU"
    },
    "panel": {
      "CPU LOAD": "CARGA CPU",
      "GPU LOAD": "CARGA GPU",
      "CPU TEMP": "TEMP. CPU",
      "GPU TEMP": "TEMP. GPU",
      "CPU FAN": "VENT. CPU",
      "GPU FAN": "VENT. GPU",
      "AIO PUMP": "BOMBA AIO"
    }
  },
  "ro": {
    "strings": {
      "s.lhm.search": "Caută senzori",
      "s.lhm.loading": "Se încarcă senzorii…",
      "s.lhm.unavailable": "LibreHardwareMonitor nu este disponibil. Pornește serverul web pe acest computer.",
      "s.lhm.empty": "Niciun senzor potrivit",
      "s.lhm.none": "Niciunul",
      "s.lhm.other": "Altele"
    },
    "catalog": {
      "Hero clusters": "Clustere principale",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "Clustere CPU și GPU ca un bord auto: încărcare, temperatură, ventilatoare și pompa AIO.",
      "CPU fan sensor": "Senzor ventilator CPU",
      "CPU fan speed": "Turație ventilator CPU",
      "Control %": "Control %",
      "RPM": "RPM",
      "CPU fan maximum RPM": "RPM maxim ventilator CPU",
      "AIO pump sensor": "Senzor pompă AIO",
      "AIO pump speed": "Turație pompă AIO",
      "AIO pump maximum RPM": "RPM maxim pompă AIO",
      "GPU fan speed": "Turație ventilator GPU",
      "GPU fan from PhoneBox": "Ventilator GPU din PhoneBox",
      "GPU fan sensor": "Senzor ventilator GPU",
      "GPU fan maximum RPM": "RPM maxim ventilator GPU"
    },
    "panel": {
      "CPU LOAD": "SARCINĂ CPU",
      "GPU LOAD": "SARCINĂ GPU",
      "CPU TEMP": "TEMP. CPU",
      "GPU TEMP": "TEMP. GPU",
      "CPU FAN": "VENT. CPU",
      "GPU FAN": "VENT. GPU",
      "AIO PUMP": "POMPĂ AIO"
    }
  },
  "nl": {
    "strings": {
      "s.lhm.search": "Sensoren zoeken",
      "s.lhm.loading": "Sensoren laden…",
      "s.lhm.unavailable": "LibreHardwareMonitor is niet beschikbaar. Start de webserver op deze computer.",
      "s.lhm.empty": "Geen overeenkomende sensoren",
      "s.lhm.none": "Geen",
      "s.lhm.other": "Overig"
    },
    "catalog": {
      "Hero clusters": "Hoofdclusters",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "CPU- en GPU-clusters als een autodashboard: belasting, temperatuur, ventilatoren en de AIO-pomp.",
      "CPU fan sensor": "CPU-ventilatorsensor",
      "CPU fan speed": "CPU-ventilatorsnelheid",
      "Control %": "Regeling %",
      "RPM": "tpm",
      "CPU fan maximum RPM": "Maximale CPU-ventilator-tpm",
      "AIO pump sensor": "AIO-pompsensor",
      "AIO pump speed": "AIO-pompsnelheid",
      "AIO pump maximum RPM": "Maximale AIO-pomp-tpm",
      "GPU fan speed": "GPU-ventilatorsnelheid",
      "GPU fan from PhoneBox": "GPU-ventilator van PhoneBox",
      "GPU fan sensor": "GPU-ventilatorsensor",
      "GPU fan maximum RPM": "Maximale GPU-ventilator-tpm"
    },
    "panel": {
      "CPU LOAD": "CPU-BELASTING",
      "GPU LOAD": "GPU-BELASTING",
      "CPU TEMP": "CPU-TEMP",
      "GPU TEMP": "GPU-TEMP",
      "CPU FAN": "CPU-VENTILATOR",
      "GPU FAN": "GPU-VENTILATOR",
      "AIO PUMP": "AIO-POMP"
    }
  },
  "pl": {
    "strings": {
      "s.lhm.search": "Szukaj czujników",
      "s.lhm.loading": "Wczytywanie czujników…",
      "s.lhm.unavailable": "LibreHardwareMonitor jest niedostępny. Uruchom jego serwer WWW na tym komputerze.",
      "s.lhm.empty": "Brak pasujących czujników",
      "s.lhm.none": "Brak",
      "s.lhm.other": "Inne"
    },
    "catalog": {
      "Hero clusters": "Klastry główne",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "Klastry CPU i GPU jak deska rozdzielcza: obciążenie, temperatura, wentylatory i pompa AIO.",
      "CPU fan sensor": "Czujnik wentylatora CPU",
      "CPU fan speed": "Prędkość wentylatora CPU",
      "Control %": "Sterowanie %",
      "RPM": "obr./min",
      "CPU fan maximum RPM": "Maks. obr./min wentylatora CPU",
      "AIO pump sensor": "Czujnik pompy AIO",
      "AIO pump speed": "Prędkość pompy AIO",
      "AIO pump maximum RPM": "Maks. obr./min pompy AIO",
      "GPU fan speed": "Prędkość wentylatora GPU",
      "GPU fan from PhoneBox": "Wentylator GPU z PhoneBox",
      "GPU fan sensor": "Czujnik wentylatora GPU",
      "GPU fan maximum RPM": "Maks. obr./min wentylatora GPU"
    },
    "panel": {
      "CPU LOAD": "OBCIĄŻENIE CPU",
      "GPU LOAD": "OBCIĄŻENIE GPU",
      "CPU TEMP": "TEMP. CPU",
      "GPU TEMP": "TEMP. GPU",
      "CPU FAN": "WENT. CPU",
      "GPU FAN": "WENT. GPU",
      "AIO PUMP": "POMPA AIO"
    }
  },
  "ru": {
    "strings": {
      "s.lhm.search": "Поиск датчиков",
      "s.lhm.loading": "Загрузка датчиков…",
      "s.lhm.unavailable": "LibreHardwareMonitor недоступен. Запустите его веб-сервер на этом компьютере.",
      "s.lhm.empty": "Нет подходящих датчиков",
      "s.lhm.none": "Нет",
      "s.lhm.other": "Другое"
    },
    "catalog": {
      "Hero clusters": "Главные кластеры",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "Кластеры CPU и GPU как на приборной панели: нагрузка, температура, вентиляторы и помпа СЖО.",
      "CPU fan sensor": "Датчик вентилятора CPU",
      "CPU fan speed": "Скорость вентилятора CPU",
      "Control %": "Управление %",
      "RPM": "об/мин",
      "CPU fan maximum RPM": "Макс. об/мин вентилятора CPU",
      "AIO pump sensor": "Датчик помпы СЖО",
      "AIO pump speed": "Скорость помпы СЖО",
      "AIO pump maximum RPM": "Макс. об/мин помпы СЖО",
      "GPU fan speed": "Скорость вентилятора GPU",
      "GPU fan from PhoneBox": "Вентилятор GPU из PhoneBox",
      "GPU fan sensor": "Датчик вентилятора GPU",
      "GPU fan maximum RPM": "Макс. об/мин вентилятора GPU"
    },
    "panel": {
      "CPU LOAD": "НАГРУЗКА CPU",
      "GPU LOAD": "НАГРУЗКА GPU",
      "CPU TEMP": "ТЕМП. CPU",
      "GPU TEMP": "ТЕМП. GPU",
      "CPU FAN": "ВЕНТ. CPU",
      "GPU FAN": "ВЕНТ. GPU",
      "AIO PUMP": "ПОМПА СЖО"
    }
  },
  "el": {
    "strings": {
      "s.lhm.search": "Αναζήτηση αισθητήρων",
      "s.lhm.loading": "Φόρτωση αισθητήρων…",
      "s.lhm.unavailable": "Το LibreHardwareMonitor δεν είναι διαθέσιμο. Ξεκινήστε τον διακομιστή ιστού σε αυτόν τον υπολογιστή.",
      "s.lhm.empty": "Δεν υπάρχουν αντίστοιχοι αισθητήρες",
      "s.lhm.none": "Κανένας",
      "s.lhm.other": "Άλλο"
    },
    "catalog": {
      "Hero clusters": "Κύρια ταμπλό",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "Ταμπλό CPU και GPU σαν αυτοκινήτου: φόρτος, θερμοκρασία, ανεμιστήρες και αντλία AIO.",
      "CPU fan sensor": "Αισθητήρας ανεμιστήρα CPU",
      "CPU fan speed": "Ταχύτητα ανεμιστήρα CPU",
      "Control %": "Έλεγχος %",
      "RPM": "RPM",
      "CPU fan maximum RPM": "Μέγιστες RPM ανεμιστήρα CPU",
      "AIO pump sensor": "Αισθητήρας αντλίας AIO",
      "AIO pump speed": "Ταχύτητα αντλίας AIO",
      "AIO pump maximum RPM": "Μέγιστες RPM αντλίας AIO",
      "GPU fan speed": "Ταχύτητα ανεμιστήρα GPU",
      "GPU fan from PhoneBox": "Ανεμιστήρας GPU από το PhoneBox",
      "GPU fan sensor": "Αισθητήρας ανεμιστήρα GPU",
      "GPU fan maximum RPM": "Μέγιστες RPM ανεμιστήρα GPU"
    },
    "panel": {
      "CPU LOAD": "ΦΟΡΤΟΣ CPU",
      "GPU LOAD": "ΦΟΡΤΟΣ GPU",
      "CPU TEMP": "ΘΕΡΜ. CPU",
      "GPU TEMP": "ΘΕΡΜ. GPU",
      "CPU FAN": "ΑΝΕΜ. CPU",
      "GPU FAN": "ΑΝΕΜ. GPU",
      "AIO PUMP": "ΑΝΤΛΙΑ AIO"
    }
  },
  "vi": {
    "strings": {
      "s.lhm.search": "Tìm cảm biến",
      "s.lhm.loading": "Đang tải cảm biến…",
      "s.lhm.unavailable": "LibreHardwareMonitor không khả dụng. Hãy chạy máy chủ web trên máy này.",
      "s.lhm.empty": "Không có cảm biến phù hợp",
      "s.lhm.none": "Không chọn",
      "s.lhm.other": "Khác"
    },
    "catalog": {
      "Hero clusters": "Cụm đồng hồ chính",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "Cụm CPU và GPU kiểu bảng đồng hồ xe: tải, nhiệt độ, quạt và bơm AIO.",
      "CPU fan sensor": "Cảm biến quạt CPU",
      "CPU fan speed": "Tốc độ quạt CPU",
      "Control %": "Điều khiển %",
      "RPM": "RPM",
      "CPU fan maximum RPM": "RPM tối đa quạt CPU",
      "AIO pump sensor": "Cảm biến bơm AIO",
      "AIO pump speed": "Tốc độ bơm AIO",
      "AIO pump maximum RPM": "RPM tối đa bơm AIO",
      "GPU fan speed": "Tốc độ quạt GPU",
      "GPU fan from PhoneBox": "Quạt GPU từ PhoneBox",
      "GPU fan sensor": "Cảm biến quạt GPU",
      "GPU fan maximum RPM": "RPM tối đa quạt GPU"
    },
    "panel": {
      "CPU LOAD": "TẢI CPU",
      "GPU LOAD": "TẢI GPU",
      "CPU TEMP": "NHIỆT CPU",
      "GPU TEMP": "NHIỆT GPU",
      "CPU FAN": "QUẠT CPU",
      "GPU FAN": "QUẠT GPU",
      "AIO PUMP": "BƠM AIO"
    }
  },
  "zh": {
    "strings": {
      "s.lhm.search": "搜索传感器",
      "s.lhm.loading": "正在加载传感器…",
      "s.lhm.unavailable": "LibreHardwareMonitor 不可用。请在这台电脑上启动其网页服务器。",
      "s.lhm.empty": "没有匹配的传感器",
      "s.lhm.none": "无",
      "s.lhm.other": "其他"
    },
    "catalog": {
      "Hero clusters": "主仪表组",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "CPU 与 GPU 汽车仪表组：负载、温度、风扇和一体式水冷泵。",
      "CPU fan sensor": "CPU 风扇传感器",
      "CPU fan speed": "CPU 风扇转速",
      "Control %": "控制 %",
      "RPM": "RPM",
      "CPU fan maximum RPM": "CPU 风扇最高 RPM",
      "AIO pump sensor": "一体式水冷泵传感器",
      "AIO pump speed": "一体式水冷泵转速",
      "AIO pump maximum RPM": "一体式水冷泵最高 RPM",
      "GPU fan speed": "GPU 风扇转速",
      "GPU fan from PhoneBox": "PhoneBox 的 GPU 风扇",
      "GPU fan sensor": "GPU 风扇传感器",
      "GPU fan maximum RPM": "GPU 风扇最高 RPM"
    },
    "panel": {
      "CPU LOAD": "CPU 负载",
      "GPU LOAD": "GPU 负载",
      "CPU TEMP": "CPU 温度",
      "GPU TEMP": "GPU 温度",
      "CPU FAN": "CPU 风扇",
      "GPU FAN": "GPU 风扇",
      "AIO PUMP": "水冷泵"
    }
  },
  "ja": {
    "strings": {
      "s.lhm.search": "センサーを検索",
      "s.lhm.loading": "センサーを読み込み中…",
      "s.lhm.unavailable": "LibreHardwareMonitor を利用できません。このパソコンで Web サーバーを起動してください。",
      "s.lhm.empty": "一致するセンサーがありません",
      "s.lhm.none": "なし",
      "s.lhm.other": "その他"
    },
    "catalog": {
      "Hero clusters": "ヒーロークラスター",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "CPU と GPU の車載メーター風クラスター：負荷、温度、ファン、AIO ポンプ。",
      "CPU fan sensor": "CPU ファンセンサー",
      "CPU fan speed": "CPU ファン速度",
      "Control %": "制御 %",
      "RPM": "RPM",
      "CPU fan maximum RPM": "CPU ファン最大 RPM",
      "AIO pump sensor": "AIO ポンプセンサー",
      "AIO pump speed": "AIO ポンプ速度",
      "AIO pump maximum RPM": "AIO ポンプ最大 RPM",
      "GPU fan speed": "GPU ファン速度",
      "GPU fan from PhoneBox": "PhoneBox の GPU ファン",
      "GPU fan sensor": "GPU ファンセンサー",
      "GPU fan maximum RPM": "GPU ファン最大 RPM"
    },
    "panel": {
      "CPU LOAD": "CPU 負荷",
      "GPU LOAD": "GPU 負荷",
      "CPU TEMP": "CPU 温度",
      "GPU TEMP": "GPU 温度",
      "CPU FAN": "CPU ファン",
      "GPU FAN": "GPU ファン",
      "AIO PUMP": "AIO ポンプ"
    }
  },
  "ko": {
    "strings": {
      "s.lhm.search": "센서 검색",
      "s.lhm.loading": "센서 불러오는 중…",
      "s.lhm.unavailable": "LibreHardwareMonitor를 사용할 수 없습니다. 이 컴퓨터에서 웹 서버를 시작하세요.",
      "s.lhm.empty": "일치하는 센서 없음",
      "s.lhm.none": "없음",
      "s.lhm.other": "기타"
    },
    "catalog": {
      "Hero clusters": "히어로 클러스터",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "CPU와 GPU 자동차 계기판 클러스터: 부하, 온도, 팬, AIO 펌프.",
      "CPU fan sensor": "CPU 팬 센서",
      "CPU fan speed": "CPU 팬 속도",
      "Control %": "제어 %",
      "RPM": "RPM",
      "CPU fan maximum RPM": "CPU 팬 최대 RPM",
      "AIO pump sensor": "AIO 펌프 센서",
      "AIO pump speed": "AIO 펌프 속도",
      "AIO pump maximum RPM": "AIO 펌프 최대 RPM",
      "GPU fan speed": "GPU 팬 속도",
      "GPU fan from PhoneBox": "PhoneBox GPU 팬",
      "GPU fan sensor": "GPU 팬 센서",
      "GPU fan maximum RPM": "GPU 팬 최대 RPM"
    },
    "panel": {
      "CPU LOAD": "CPU 부하",
      "GPU LOAD": "GPU 부하",
      "CPU TEMP": "CPU 온도",
      "GPU TEMP": "GPU 온도",
      "CPU FAN": "CPU 팬",
      "GPU FAN": "GPU 팬",
      "AIO PUMP": "AIO 펌프"
    }
  },
  "id": {
    "strings": {
      "s.lhm.search": "Cari sensor",
      "s.lhm.loading": "Memuat sensor…",
      "s.lhm.unavailable": "LibreHardwareMonitor tidak tersedia. Jalankan server webnya di komputer ini.",
      "s.lhm.empty": "Tidak ada sensor yang cocok",
      "s.lhm.none": "Tidak ada",
      "s.lhm.other": "Lainnya"
    },
    "catalog": {
      "Hero clusters": "Kluster utama",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "Kluster CPU dan GPU seperti dasbor mobil: beban, suhu, kipas, dan pompa AIO.",
      "CPU fan sensor": "Sensor kipas CPU",
      "CPU fan speed": "Kecepatan kipas CPU",
      "Control %": "Kontrol %",
      "RPM": "RPM",
      "CPU fan maximum RPM": "RPM maksimum kipas CPU",
      "AIO pump sensor": "Sensor pompa AIO",
      "AIO pump speed": "Kecepatan pompa AIO",
      "AIO pump maximum RPM": "RPM maksimum pompa AIO",
      "GPU fan speed": "Kecepatan kipas GPU",
      "GPU fan from PhoneBox": "Kipas GPU dari PhoneBox",
      "GPU fan sensor": "Sensor kipas GPU",
      "GPU fan maximum RPM": "RPM maksimum kipas GPU"
    },
    "panel": {
      "CPU LOAD": "BEBAN CPU",
      "GPU LOAD": "BEBAN GPU",
      "CPU TEMP": "SUHU CPU",
      "GPU TEMP": "SUHU GPU",
      "CPU FAN": "KIPAS CPU",
      "GPU FAN": "KIPAS GPU",
      "AIO PUMP": "POMPA AIO"
    }
  },
  "th": {
    "strings": {
      "s.lhm.search": "ค้นหาเซ็นเซอร์",
      "s.lhm.loading": "กำลังโหลดเซ็นเซอร์…",
      "s.lhm.unavailable": "LibreHardwareMonitor ใช้ไม่ได้ โปรดเริ่มเว็บเซิร์ฟเวอร์บนคอมพิวเตอร์นี้",
      "s.lhm.empty": "ไม่มีเซ็นเซอร์ที่ตรงกัน",
      "s.lhm.none": "ไม่มี",
      "s.lhm.other": "อื่น ๆ"
    },
    "catalog": {
      "Hero clusters": "คลัสเตอร์หลัก",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "คลัสเตอร์ CPU และ GPU แบบหน้าปัดรถ: โหลด อุณหภูมิ พัดลม และปั๊ม AIO",
      "CPU fan sensor": "เซ็นเซอร์พัดลม CPU",
      "CPU fan speed": "ความเร็วพัดลม CPU",
      "Control %": "ควบคุม %",
      "RPM": "RPM",
      "CPU fan maximum RPM": "RPM สูงสุดของพัดลม CPU",
      "AIO pump sensor": "เซ็นเซอร์ปั๊ม AIO",
      "AIO pump speed": "ความเร็วปั๊ม AIO",
      "AIO pump maximum RPM": "RPM สูงสุดของปั๊ม AIO",
      "GPU fan speed": "ความเร็วพัดลม GPU",
      "GPU fan from PhoneBox": "พัดลม GPU จาก PhoneBox",
      "GPU fan sensor": "เซ็นเซอร์พัดลม GPU",
      "GPU fan maximum RPM": "RPM สูงสุดของพัดลม GPU"
    },
    "panel": {
      "CPU LOAD": "โหลด CPU",
      "GPU LOAD": "โหลด GPU",
      "CPU TEMP": "อุณหภูมิ CPU",
      "GPU TEMP": "อุณหภูมิ GPU",
      "CPU FAN": "พัดลม CPU",
      "GPU FAN": "พัดลม GPU",
      "AIO PUMP": "ปั๊ม AIO"
    }
  },
  "uk": {
    "strings": {
      "s.lhm.search": "Пошук датчиків",
      "s.lhm.loading": "Завантаження датчиків…",
      "s.lhm.unavailable": "LibreHardwareMonitor недоступний. Запустіть його вебсервер на цьому комп’ютері.",
      "s.lhm.empty": "Немає відповідних датчиків",
      "s.lhm.none": "Немає",
      "s.lhm.other": "Інше"
    },
    "catalog": {
      "Hero clusters": "Головні кластери",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "Кластери CPU і GPU як на панелі авто: навантаження, температура, вентилятори й помпа СРО.",
      "CPU fan sensor": "Датчик вентилятора CPU",
      "CPU fan speed": "Швидкість вентилятора CPU",
      "Control %": "Керування %",
      "RPM": "об/хв",
      "CPU fan maximum RPM": "Макс. об/хв вентилятора CPU",
      "AIO pump sensor": "Датчик помпи СРО",
      "AIO pump speed": "Швидкість помпи СРО",
      "AIO pump maximum RPM": "Макс. об/хв помпи СРО",
      "GPU fan speed": "Швидкість вентилятора GPU",
      "GPU fan from PhoneBox": "Вентилятор GPU з PhoneBox",
      "GPU fan sensor": "Датчик вентилятора GPU",
      "GPU fan maximum RPM": "Макс. об/хв вентилятора GPU"
    },
    "panel": {
      "CPU LOAD": "НАВАНТАЖЕННЯ CPU",
      "GPU LOAD": "НАВАНТАЖЕННЯ GPU",
      "CPU TEMP": "ТЕМП. CPU",
      "GPU TEMP": "ТЕМП. GPU",
      "CPU FAN": "ВЕНТ. CPU",
      "GPU FAN": "ВЕНТ. GPU",
      "AIO PUMP": "ПОМПА СРО"
    }
  },
  "hi": {
    "strings": {
      "s.lhm.search": "सेंसर खोजें",
      "s.lhm.loading": "सेंसर लोड हो रहे हैं…",
      "s.lhm.unavailable": "LibreHardwareMonitor उपलब्ध नहीं है। इस कंप्यूटर पर उसका वेब सर्वर चलाएँ।",
      "s.lhm.empty": "कोई मेल खाता सेंसर नहीं",
      "s.lhm.none": "कोई नहीं",
      "s.lhm.other": "अन्य"
    },
    "catalog": {
      "Hero clusters": "मुख्य क्लस्टर",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "CPU और GPU कार-डैशबोर्ड क्लस्टर: लोड, तापमान, पंखे और AIO पंप।",
      "CPU fan sensor": "CPU पंखा सेंसर",
      "CPU fan speed": "CPU पंखा गति",
      "Control %": "नियंत्रण %",
      "RPM": "RPM",
      "CPU fan maximum RPM": "CPU पंखा अधिकतम RPM",
      "AIO pump sensor": "AIO पंप सेंसर",
      "AIO pump speed": "AIO पंप गति",
      "AIO pump maximum RPM": "AIO पंप अधिकतम RPM",
      "GPU fan speed": "GPU पंखा गति",
      "GPU fan from PhoneBox": "PhoneBox से GPU पंखा",
      "GPU fan sensor": "GPU पंखा सेंसर",
      "GPU fan maximum RPM": "GPU पंखा अधिकतम RPM"
    },
    "panel": {
      "CPU LOAD": "CPU लोड",
      "GPU LOAD": "GPU लोड",
      "CPU TEMP": "CPU तापमान",
      "GPU TEMP": "GPU तापमान",
      "CPU FAN": "CPU पंखा",
      "GPU FAN": "GPU पंखा",
      "AIO PUMP": "AIO पंप"
    }
  },
  "cs": {
    "strings": {
      "s.lhm.search": "Hledat senzory",
      "s.lhm.loading": "Načítání senzorů…",
      "s.lhm.unavailable": "LibreHardwareMonitor není dostupný. Spusťte jeho webový server na tomto počítači.",
      "s.lhm.empty": "Žádné odpovídající senzory",
      "s.lhm.none": "Žádný",
      "s.lhm.other": "Jiné"
    },
    "catalog": {
      "Hero clusters": "Hlavní clustery",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "Clustery CPU a GPU jako palubní deska: zátěž, teplota, ventilátory a čerpadlo AIO.",
      "CPU fan sensor": "Senzor ventilátoru CPU",
      "CPU fan speed": "Otáčky ventilátoru CPU",
      "Control %": "Řízení %",
      "RPM": "ot./min",
      "CPU fan maximum RPM": "Max. ot./min ventilátoru CPU",
      "AIO pump sensor": "Senzor čerpadla AIO",
      "AIO pump speed": "Otáčky čerpadla AIO",
      "AIO pump maximum RPM": "Max. ot./min čerpadla AIO",
      "GPU fan speed": "Otáčky ventilátoru GPU",
      "GPU fan from PhoneBox": "Ventilátor GPU z PhoneBox",
      "GPU fan sensor": "Senzor ventilátoru GPU",
      "GPU fan maximum RPM": "Max. ot./min ventilátoru GPU"
    },
    "panel": {
      "CPU LOAD": "ZÁTĚŽ CPU",
      "GPU LOAD": "ZÁTĚŽ GPU",
      "CPU TEMP": "TEPL. CPU",
      "GPU TEMP": "TEPL. GPU",
      "CPU FAN": "VENT. CPU",
      "GPU FAN": "VENT. GPU",
      "AIO PUMP": "ČERPADLO AIO"
    }
  },
  "ar": {
    "strings": {
      "s.lhm.search": "البحث في المستشعرات",
      "s.lhm.loading": "جارٍ تحميل المستشعرات…",
      "s.lhm.unavailable": "LibreHardwareMonitor غير متاح. شغّل خادم الويب على هذا الكمبيوتر.",
      "s.lhm.empty": "لا توجد مستشعرات مطابقة",
      "s.lhm.none": "بدون",
      "s.lhm.other": "أخرى"
    },
    "catalog": {
      "Hero clusters": "مجموعات العدادات",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "مجموعات CPU وGPU كلوحة سيارة: الحمل ودرجة الحرارة والمراوح ومضخة AIO.",
      "CPU fan sensor": "مستشعر مروحة CPU",
      "CPU fan speed": "سرعة مروحة CPU",
      "Control %": "تحكم %",
      "RPM": "دورة/د",
      "CPU fan maximum RPM": "أقصى سرعة لمروحة CPU",
      "AIO pump sensor": "مستشعر مضخة AIO",
      "AIO pump speed": "سرعة مضخة AIO",
      "AIO pump maximum RPM": "أقصى سرعة لمضخة AIO",
      "GPU fan speed": "سرعة مروحة GPU",
      "GPU fan from PhoneBox": "مروحة GPU من PhoneBox",
      "GPU fan sensor": "مستشعر مروحة GPU",
      "GPU fan maximum RPM": "أقصى سرعة لمروحة GPU"
    },
    "panel": {
      "CPU LOAD": "حمل CPU",
      "GPU LOAD": "حمل GPU",
      "CPU TEMP": "حرارة CPU",
      "GPU TEMP": "حرارة GPU",
      "CPU FAN": "مروحة CPU",
      "GPU FAN": "مروحة GPU",
      "AIO PUMP": "مضخة AIO"
    }
  },
  "fa": {
    "strings": {
      "s.lhm.search": "جستجوی حسگرها",
      "s.lhm.loading": "در حال بارگذاری حسگرها…",
      "s.lhm.unavailable": "LibreHardwareMonitor در دسترس نیست. وب‌سرور آن را روی این رایانه اجرا کنید.",
      "s.lhm.empty": "حسگر منطبقی نیست",
      "s.lhm.none": "هیچ",
      "s.lhm.other": "سایر"
    },
    "catalog": {
      "Hero clusters": "خوشه‌های اصلی",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "خوشه‌های CPU و GPU شبیه داشبورد خودرو: بار، دما، فن‌ها و پمپ AIO.",
      "CPU fan sensor": "حسگر فن CPU",
      "CPU fan speed": "سرعت فن CPU",
      "Control %": "کنترل %",
      "RPM": "دور/دقیقه",
      "CPU fan maximum RPM": "حداکثر دور فن CPU",
      "AIO pump sensor": "حسگر پمپ AIO",
      "AIO pump speed": "سرعت پمپ AIO",
      "AIO pump maximum RPM": "حداکثر دور پمپ AIO",
      "GPU fan speed": "سرعت فن GPU",
      "GPU fan from PhoneBox": "فن GPU از PhoneBox",
      "GPU fan sensor": "حسگر فن GPU",
      "GPU fan maximum RPM": "حداکثر دور فن GPU"
    },
    "panel": {
      "CPU LOAD": "بار CPU",
      "GPU LOAD": "بار GPU",
      "CPU TEMP": "دمای CPU",
      "GPU TEMP": "دمای GPU",
      "CPU FAN": "فن CPU",
      "GPU FAN": "فن GPU",
      "AIO PUMP": "پمپ AIO"
    }
  },
  "zh-Hant": {
    "strings": {
      "s.lhm.search": "搜尋感測器",
      "s.lhm.loading": "正在載入感測器…",
      "s.lhm.unavailable": "LibreHardwareMonitor 無法使用。請在這台電腦上啟動其網頁伺服器。",
      "s.lhm.empty": "沒有相符的感測器",
      "s.lhm.none": "無",
      "s.lhm.other": "其他"
    },
    "catalog": {
      "Hero clusters": "主儀表組",
      "CPU and GPU car-dashboard clusters: load, temperature, fans and the AIO pump.": "CPU 與 GPU 汽車儀表組：負載、溫度、風扇與一體式水冷泵。",
      "CPU fan sensor": "CPU 風扇感測器",
      "CPU fan speed": "CPU 風扇轉速",
      "Control %": "控制 %",
      "RPM": "RPM",
      "CPU fan maximum RPM": "CPU 風扇最高 RPM",
      "AIO pump sensor": "一體式水冷泵感測器",
      "AIO pump speed": "一體式水冷泵轉速",
      "AIO pump maximum RPM": "一體式水冷泵最高 RPM",
      "GPU fan speed": "GPU 風扇轉速",
      "GPU fan from PhoneBox": "PhoneBox 的 GPU 風扇",
      "GPU fan sensor": "GPU 風扇感測器",
      "GPU fan maximum RPM": "GPU 風扇最高 RPM"
    },
    "panel": {
      "CPU LOAD": "CPU 負載",
      "GPU LOAD": "GPU 負載",
      "CPU TEMP": "CPU 溫度",
      "GPU TEMP": "GPU 溫度",
      "CPU FAN": "CPU 風扇",
      "GPU FAN": "GPU 風扇",
      "AIO PUMP": "水冷泵"
    }
  }
}));
