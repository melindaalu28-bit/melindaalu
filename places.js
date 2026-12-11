const visitedPlaces = [
  { name: 'Vancouver, Canada', coordinates: [49.2827, -123.1207] },
  { name: 'Bozeman, Montana', coordinates: [45.677, -111.0429] },
  {
    name: 'Seattle, Washington',
    coordinates: [47.6062, -122.3321],
    photos: [
      {
        src: 'img/places/seattle-01.jpg',
        alt: 'A walk toward the Space Needle in Seattle.',
      },
    ],
  },
  {
    name: 'Las Vegas, Nevada',
    coordinates: [36.1699, -115.1398],
    photos: [
      {
        src: 'img/places/las-vegas-01.jpg',
        alt: 'Three people posing together beneath purple lights in Las Vegas.',
      },
    ],
  },
  { name: 'Brian Head, Utah', coordinates: [37.6928, -112.8494] },
  { name: 'Salt Lake City, Utah', coordinates: [40.7608, -111.891] },
  {
    name: 'Park City, Utah',
    coordinates: [40.6461, -111.498],
    photos: [
      {
        src: 'img/places/park-city-01.jpg',
        alt: 'Snow-covered ski slopes at Park City, Utah.',
      },
    ],
  },
  { name: 'Phoenix, Arizona', coordinates: [33.4484, -112.074] },
  { name: 'Denver, Colorado', coordinates: [39.7392, -104.9903] },
  { name: 'Dallas, Texas', coordinates: [32.7767, -96.797] },
  { name: 'Chicago, Illinois', coordinates: [41.8781, -87.6298] },
  {
    name: 'St. Paul, Minnesota',
    coordinates: [44.9537, -93.09],
    photos: [
      {
        src: 'img/places/st-paul-01.png',
        alt: 'An indoor amusement park with rides beneath a glass roof.',
      },
    ],
  },
  {
    name: 'Nashville, Tennessee',
    coordinates: [36.1627, -86.7816],
    photos: [
      {
        src: 'img/places/nashville-01.png',
        alt: 'A bridge and trees in Nashville at sunset.',
      },
    ],
  },
  {
    name: 'Toledo, Ohio',
    coordinates: [41.6528, -83.5379],
    photos: [
      {
        src: 'img/places/toledo-01.jpg',
        alt: 'Three people laughing together outdoors at sunset.',
      },
      {
        src: 'img/places/toledo-02.jpg',
        alt: 'Four people gathered around a golf cart at dusk.',
      },
    ],
  },
  {
    name: 'Atlanta, Georgia',
    coordinates: [33.749, -84.388],
    photos: [
      {
        src: 'img/places/atlanta-01.png',
        alt: 'The Atlanta skyline at sunset.',
      },
      {
        src: 'img/places/atlanta-02.png',
        alt: 'A crowd at a Jon Ossoff campaign event.',
      },
      {
        src: 'img/places/atlanta-03.png',
        alt: 'The World of Coca-Cola building in Atlanta.',
      },
    ],
  },
  {
    name: 'Macon, Georgia',
    coordinates: [32.8407, -83.6324],
    photos: [
      {
        src: 'img/places/macon-01.png',
        alt: 'Four people posing together outside a brick building in Macon.',
      },
    ],
  },
  { name: 'Arlington, Virginia', coordinates: [38.8816, -77.091] },
  {
    name: 'Washington, D.C.',
    coordinates: [38.9072, -77.0369],
    photos: [
      {
        src: 'img/places/washington-dc-01.png',
        alt: 'A group posing together in a courtroom.',
      },
      {
        src: 'img/places/washington-dc-02.png',
        alt: 'The entrance to the District of Columbia courthouse.',
      },
    ],
  },
  {
    name: 'Baltimore, Maryland',
    coordinates: [39.2904, -76.6122],
    photos: [
      {
        src: 'img/places/baltimore-01.jpg',
        alt: 'Two people posing together by the Baltimore waterfront.',
      },
    ],
  },
  { name: 'Philadelphia, Pennsylvania', coordinates: [39.9526, -75.1652] },
  { name: 'Boston, Massachusetts', coordinates: [42.3601, -71.0589] },
  {
    name: 'New York, New York',
    coordinates: [40.7128, -74.006],
    featured: true,
    photos: [
      {
        src: 'img/places/new-york-01.png',
        alt: 'The Oculus and skyscrapers in Lower Manhattan.',
      },
      {
        src: 'img/places/new-york-02.png',
        alt: 'A person sitting on the steps of the Metropolitan Museum of Art.',
      },
      {
        src: 'img/places/new-york-03.png',
        alt: 'Three people posing together at a restaurant.',
      },
      {
        src: 'img/places/new-york-04.png',
        alt: 'Two people holding colorful fans at a street festival.',
      },
    ],
  },
  { name: 'Shanghai, China', coordinates: [31.2304, 121.4737] },
  { name: 'Huangshan Mountain, China', coordinates: [30.1333, 118.1667] },
  {
    name: 'Beijing, China',
    coordinates: [39.9042, 116.4074],
    photos: [
      {
        src: 'img/places/beijing-01.jpg',
        alt: 'A woman and two children posing outdoors in Beijing.',
      },
    ],
  },
  { name: 'Jilin, China', coordinates: [43.8378, 126.5494] },
  { name: 'Suzhou, China', coordinates: [31.2989, 120.5853] },
  {
    name: 'Shenzhen, China',
    coordinates: [22.5431, 114.0579],
    photos: [
      {
        src: 'img/places/shenzhen-01.jpg',
        alt: 'Two people posing together on a busy pedestrian street in Shenzhen.',
      },
      {
        src: 'img/places/shenzhen-02.jpg',
        alt: 'A person standing on a terrace overlooking a garden in Shenzhen.',
      },
    ],
  },
  {
    name: 'Hong Kong',
    coordinates: [22.3193, 114.1694],
    featured: true,
    photos: [
      {
        src: 'img/places/hong-kong-01.png',
        alt: 'Hong Kong waterfront and skyline at sunset.',
      },
      {
        src: 'img/places/hong-kong-02.png',
        alt: 'A view of Hong Kong and its harbor from above.',
      },
      {
        src: 'img/places/hong-kong-03.png',
        alt: 'A colorful ferry crossing Hong Kong harbor.',
      },
    ],
  },
  {
    name: 'Tokyo, Japan',
    coordinates: [35.6762, 139.6503],
    photos: [
      {
        src: 'img/places/tokyo-01.png',
        alt: 'A red pagoda against a blue sky in Tokyo.',
      },
      {
        src: 'img/places/tokyo-02.png',
        alt: 'A visitor among reflective sculptures at an art installation.',
      },
      {
        src: 'img/places/tokyo-03.png',
        alt: 'A wooden shrine gate beneath a blue sky in Tokyo.',
      },
    ],
  },
  { name: 'Osaka, Japan', coordinates: [34.6937, 135.5023] },
  { name: 'Kyoto, Japan', coordinates: [35.0116, 135.7681] },
  { name: 'Sapporo, Japan', coordinates: [43.0618, 141.3545] },
  {
    name: 'Cabo San Lucas, Mexico',
    coordinates: [22.8905, -109.9167],
    photos: [
      {
        src: 'img/places/cabo-san-lucas-01.jpg',
        alt: 'Four people posing together on a beach at dusk.',
      },
    ],
  },
  {
    name: 'Mexico City, Mexico',
    coordinates: [19.4326, -99.1332],
    photos: [
      {
        src: 'img/places/mexico-city-01.jpg',
        alt: 'Visitors on the stone steps of a pyramid.',
      },
      {
        src: 'img/places/mexico-city-02.png',
        alt: 'A meal with tacos, potatoes, and sauces.',
      },
      {
        src: 'img/places/mexico-city-03.png',
        alt: 'Museum exhibits beneath a colorful mural.',
      },
    ],
  },
  {
    name: 'Rome, Italy',
    coordinates: [41.9028, 12.4964],
    photos: [
      {
        src: 'img/places/rome-01.png',
        alt: 'Ancient ruins surrounded by buildings in Rome.',
      },
      {
        src: 'img/places/rome-02.jpg',
        alt: 'The Colosseum in Rome beneath a blue sky.',
      },
    ],
  },
  { name: 'London, UK', coordinates: [51.5072, -0.1276] },
  {
    name: 'Madrid, Spain',
    coordinates: [40.4168, -3.7038],
    photos: [
      {
        src: 'img/places/madrid-01.jpg',
        alt: 'A group on a street in Madrid.',
      },
      {
        src: 'img/places/madrid-02.png',
        alt: 'A view over Madrid at dusk.',
      },
    ],
  },
  {
    name: 'Florence, Italy',
    coordinates: [43.7696, 11.2558],
    photos: [
      {
        src: 'img/places/florence-01.jpg',
        alt: 'A person standing near Florence Cathedral.',
      },
    ],
  },
  { name: 'Venice, Italy', coordinates: [45.4408, 12.3155] },
  { name: 'Princeton, New Jersey', coordinates: [40.3573, -74.6672] },
  { name: 'Poughkeepsie, New York', coordinates: [41.7004, -73.921] },
  { name: 'Amherst, Massachusetts', coordinates: [42.3732, -72.5199] },
  { name: 'New Haven, Connecticut', coordinates: [41.3083, -72.9279] },
  {
    name: 'Irvine, California',
    coordinates: [33.6846, -117.8265],
    photos: [
      {
        src: 'img/places/irvine-01.jpg',
        alt: 'A mock trial team posing together at a table.',
      },
      {
        src: 'img/places/irvine-02.png',
        alt: 'Stormtroopers lined up inside a themed attraction.',
      },
    ],
  },
  { name: 'Long Beach, California', coordinates: [33.7701, -118.1937] },
  { name: 'Laguna Beach, California', coordinates: [33.5427, -117.7854] },
  { name: 'San Luis Obispo, California', coordinates: [35.2828, -120.6596] },
  { name: 'Santa Barbara, California', coordinates: [34.4208, -119.6982] },
  {
    name: 'Berkeley, California',
    coordinates: [37.8715, -122.273],
    photos: [
      {
        src: 'img/places/berkeley-01.png',
        alt: 'Four people posing together outdoors in Berkeley.',
      },
      {
        src: 'img/places/berkeley-02.png',
        alt: 'A view over Berkeley and the bay at sunset.',
      },
      {
        src: 'img/places/berkeley-03.png',
        alt: 'Three people posing outside a building in Berkeley.',
      },
    ],
  },
  {
    name: 'San Jose, California',
    coordinates: [37.3382, -121.8863],
    photos: [
      {
        src: 'img/places/san-jose-01.jpg',
        alt: 'Three people sitting together in a wooded area.',
      },
    ],
  },
  {
    name: 'Napa, California',
    coordinates: [38.2975, -122.2869],
    photos: [
      {
        src: 'img/places/napa-01.jpg',
        alt: 'Two people standing beside a stone building and roses.',
      },
      {
        src: 'img/places/napa-02.jpg',
        alt: 'Three people holding glasses in a garden.',
      },
    ],
  },
  {
    name: 'San Francisco, California',
    coordinates: [37.7749, -122.4194],
    featured: true,
    photos: [
      {
        src: 'img/places/san-francisco-01.png',
        alt: 'The Golden Gate Bridge above the water in San Francisco.',
      },
      {
        src: 'img/places/san-francisco-02.png',
        alt: 'A baseball game at Oracle Park in San Francisco.',
      },
      {
        src: 'img/places/san-francisco-03.jpg',
        alt: 'Six people posing together with the Golden Gate Bridge in the background.',
      },
    ],
  },
  {
    name: 'Sausalito, California',
    coordinates: [37.8591, -122.4853],
    photos: [
      {
        src: 'img/places/sausalito-01.png',
        alt: 'People walking along a grassy coastal trail in Marin.',
      },
    ],
  },
  {
    name: 'Los Angeles, California',
    coordinates: [34.0522, -118.2437],
    photos: [
      {
        src: 'img/places/los-angeles-01.png',
        alt: 'People walking beneath lanterns in Los Angeles.',
      },
      {
        src: 'img/places/los-angeles-02.png',
        alt: 'Mario and Luigi greeting visitors at a theme park.',
      },
    ],
  },
  { name: 'Julian, California', coordinates: [33.0787, -116.6011] },
  {
    name: 'Maui, Hawaii',
    coordinates: [20.7984, -156.3319],
    photos: [
      {
        src: 'img/places/maui-01.jpg',
        alt: 'People posing on a rocky beach beside the ocean in Maui.',
      },
      {
        src: 'img/places/maui-02.jpg',
        alt: 'Sea turtles resting on a beach in Maui.',
      },
    ],
  },
  {
    name: 'Honolulu, Hawaii',
    coordinates: [21.3069, -157.8583],
    photos: [
      {
        src: 'img/places/honolulu-01.png',
        alt: 'Two people wearing rain ponchos among tropical plants.',
      },
      {
        src: 'img/places/honolulu-02.png',
        alt: 'A painted surfboard among palm trees.',
      },
    ],
  },
  {
    name: 'Fresno, California',
    coordinates: [36.7378, -119.7871],
    photos: [
      {
        src: 'img/places/fresno-01.png',
        alt: 'A group celebrating together with trophies in Fresno.',
      },
    ],
  },
  {
    name: 'Yosemite, California',
    coordinates: [37.8651, -119.5383],
    photos: [
      {
        src: 'img/places/yosemite-01.png',
        alt: 'Half Dome and waterfalls seen from above in Yosemite.',
      },
      {
        src: 'img/places/yosemite-02.jpg',
        alt: 'A person kayaking on a lake surrounded by trees.',
      },
      {
        src: 'img/places/yosemite-03.jpg',
        alt: 'Five people posing together on a bridge in Yosemite.',
      },
    ],
  },
  {
    name: 'Zion National Park, Utah',
    coordinates: [37.2982, -113.0263],
    photos: [
      {
        src: 'img/places/zion-01.jpg',
        alt: 'Red cliffs and greenery beneath a blue sky in Zion National Park.',
      },
    ],
  },
  { name: 'Yellowstone National Park, Montana', coordinates: [44.428, -110.5885] },
  { name: 'Bryce Canyon National Park, Utah', coordinates: [37.593, -112.1871] },
  {
    name: 'Lake Tahoe, California',
    coordinates: [39.0968, -120.0324],
    photos: [
      {
        src: 'img/places/lake-tahoe-01.png',
        alt: 'Lake Tahoe and distant mountains framed by pine trees.',
      },
      {
        src: 'img/places/lake-tahoe-02.png',
        alt: 'A river flowing through a forested landscape near Lake Tahoe.',
      },
      {
        src: 'img/places/lake-tahoe-03.jpg',
        alt: 'A boat on Lake Tahoe with mountains in the evening light.',
      },
    ],
  },
  { name: 'Death Valley National Park, California', coordinates: [36.5054, -117.0794] },
  {
    name: 'Big Bear, California',
    coordinates: [34.2439, -116.9114],
    photos: [
      {
        src: 'img/places/big-bear-01.jpg',
        alt: 'Two skiers posing with mountains behind them in Big Bear.',
      },
    ],
  },
  {
    name: 'Sequoia, California',
    coordinates: [36.4864, -118.5658],
    photos: [
      {
        src: 'img/places/sequoia-01.png',
        alt: 'A lake reflecting snowy rocks and trees in Sequoia.',
      },
    ],
  },
  {
    name: 'Mammoth, California',
    coordinates: [37.6485, -118.9721],
    photos: [
      {
        src: 'img/places/mammoth-01.png',
        alt: 'Skiers with Santa and a mammoth mascot on a snowy slope.',
      },
    ],
  },
  {
    name: 'South China Sea, China',
    coordinates: [17.5, 114.5],
    photos: [
      {
        src: 'img/places/south-china-sea-01.png',
        alt: 'A long bridge stretching across the sea.',
      },
    ],
  },
  {
    name: 'Carmel by the Sea, California',
    coordinates: [36.5552, -121.9233],
    photos: [
      {
        src: 'img/places/carmel-by-the-sea-01.png',
        alt: 'People enjoying a sandy beach in Carmel by the Sea.',
      },
    ],
  },
  {
    name: 'Davis, California',
    coordinates: [38.5449, -121.7405],
    photos: [
      {
        src: 'img/places/davis-01.png',
        alt: 'Baskets of peaches at a produce stand.',
      },
      {
        src: 'img/places/davis-02.png',
        alt: 'Four people swimming in a river.',
      },
    ],
  },
  { name: 'Sacramento, California', coordinates: [38.5816, -121.4944] },
  {
    name: 'San Diego, California',
    coordinates: [32.7157, -117.1611],
    featured: true,
    photos: [
      {
        src: 'img/places/san-diego-01.png',
        alt: 'A baseball game at a San Diego stadium.',
      },
      {
        src: 'img/places/san-diego-02.png',
        alt: 'Sunset over the San Diego coastline.',
      },
      {
        src: 'img/places/san-diego-03.png',
        alt: 'Plants beneath a wooden lattice roof in San Diego.',
      },
      {
        src: 'img/places/san-diego-04.png',
        alt: 'Two people sharing a meal in San Diego.',
      },
    ],
  },
];

const mapContainer = document.getElementById('travel-map');
const mapStatus = document.getElementById('map-status');

if (window.L) {
  const map = L.map(mapContainer, { scrollWheelZoom: false });
  map.zoomControl.setPosition('bottomleft');

  const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);
  tiles.on('tileerror', () => showMapStatus('Map tiles could not load. Check your internet connection.'));

  const canCluster = typeof L.markerClusterGroup === 'function';
  const markers = canCluster
    ? L.markerClusterGroup({
      maxClusterRadius: 28,
      spiderfyOnMaxZoom: true,
      showCoverageOnHover: false,
      iconCreateFunction: (cluster) => L.divIcon({
        className: 'travel-cluster-icon',
        html: `<span>${cluster.getChildCount()}</span>`,
        iconSize: [38, 38],
      }),
    })
    : L.featureGroup();
  if (!canCluster) showMapStatus('Pin grouping could not load; nearby pins may overlap.');

  for (const place of visitedPlaces) {
    const marker = L.marker(place.coordinates, {
      title: place.name,
      alt: place.name,
      icon: createPinIcon(place.featured),
      riseOnHover: true,
    });
    marker.bindTooltip(place.name, { direction: 'top', offset: [0, -30] });
    marker.bindPopup(createPlacePopup(place), {
      maxHeight: Math.max(140, mapContainer.clientHeight - 130),
      closeButton: false,
      className: 'travel-photo-popup',
      maxWidth: 280,
      offset: [0, -28],
    });
    markers.addLayer(marker);
  }

  map.addLayer(markers);
  map.fitBounds(L.latLngBounds(visitedPlaces.map((place) => place.coordinates)), {
    padding: [32, 32],
    maxZoom: 3,
  });
} else {
  showMapStatus('The map could not load. Check your internet connection and reload.');
}

function createPinIcon(featured) {
  const sticker = document.createElement('span');
  sticker.className = `travel-pin${featured ? ' travel-pin--star' : ''}`;
  sticker.setAttribute('aria-hidden', 'true');
  sticker.textContent = featured ? '★' : '';

  return L.divIcon({
    className: 'travel-pin-icon',
    html: sticker,
    iconSize: featured ? [38, 38] : [30, 38],
    iconAnchor: featured ? [19, 34] : [15, 36],
    popupAnchor: [0, -32],
  });
}

function createPlacePopup(place) {
  const card = document.createElement('section');
  card.className = 'travel-popup-card';

  const heading = document.createElement('h2');
  heading.className = 'travel-popup-title';
  heading.textContent = place.name;
  card.append(heading);

  if (!place.photos?.length) {
    return card;
  }

  const gallery = document.createElement('div');
  gallery.className = 'travel-polaroid-stack';
  for (const [index, photo] of place.photos.entries()) {
    const polaroid = document.createElement('figure');
    polaroid.className = 'travel-polaroid';
    polaroid.style.setProperty('--polaroid-tilt', `${index % 2 === 0 ? -2 : 2}deg`);

    const image = document.createElement('img');
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = 'lazy';
    polaroid.append(image);

    gallery.append(polaroid);
  }
  card.append(gallery);
  return card;
}

function showMapStatus(message) {
  mapStatus.textContent = message;
  mapStatus.hidden = false;
}
