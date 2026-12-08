const canonicalNames = new Map([
  ['Adam DeJans', 'Adam DeJans Jr.'],
  ['Adam DeJans Jr', 'Adam DeJans Jr.'],
  ['Adam DeJans Jr.', 'Adam DeJans Jr.'],
  ['Baljeet Singh', 'Baljeet Singh Kandhari'],
  ['Carole-Ann Matignon', 'Carole-Ann Berlioz'],
  ['Charles L. Forgy', 'Charles Forgy'],
  ['Denis Gagné', 'Denis Gagne'],
  ['Daniel Selman', 'Dan Selman'],
  ['Dr. Bob Moore', 'Bob Moore'],
  ['Dr. John Svirbely', 'John Svirbely'],
  ['Dr. Vijay Bandekar', 'Vijay Bandekar'],
  ['J Jansonius', 'Jack Jansonius'],
  ['James C. Owen', 'James Owen'],
  ['Kurth Wilfried', 'Wilfried Kurth'],
  ['Michael Parish', 'Mike Parish'],
  ['Prof. Jan Vanthienen', 'Jan Vanthienen'],
  ['Robert Parker', 'Rob Parker'],
]);

const profileUrls = new Map([
  ['Adam DeJans Jr.', '/contributors/adam-dejans-jr/'],
  ['Aakash Gupta', 'https://substack.com/@aakashgupta'],
  ['Akeel Attar', 'https://www.linkedin.com/in/akeel-attar-b472a3/'],
  ['François LABURTHE', 'https://www.linkedin.com/in/fran%C3%A7ois-laburthe-b425a0/'],
  ['Kurt Cagle', 'https://substack.com/@kurtcagle'],
  ['Meinolf Sellmann', 'https://www.linkedin.com/in/meinolf-sellmann/'],
  ['Michael Fieg', 'https://www.linkedin.com/in/michaelfieg/'],
  ['Jens Schulz', 'https://www.linkedin.com/in/jens-schulz-822753134/'],
  ['Neel Sundaresan', 'https://www.linkedin.com/in/neel-sundaresan-a964a2/'],
  ['Nick Saraev', 'https://www.linkedin.com/in/nick-saraev/'],
  ['Rod Johnson', 'https://medium.com/@springrod?source=post_page---byline--616ccde93533-----------------------------------------'],
  ['Roderich Wallrath', 'https://www.linkedin.com/in/roderichwallrath/overlay/background-photo/'],
]);

export function canonicalAuthorName(name?: string) {
  if (!name) return name;
  return canonicalNames.get(name.trim()) ?? name.trim();
}

export function canonicalAuthorNames(name?: string) {
  if (!name) return [];

  return [...new Set(
    name
      .split(/\s*(?:&|\band\b|,)\s*/i)
      .map(canonicalAuthorName)
      .filter((value): value is string => Boolean(value)),
  )];
}

export function authorUrl(name?: string, fallback?: string) {
  const canonicalName = canonicalAuthorName(name);
  if (!canonicalName) return fallback;
  return profileUrls.get(canonicalName) ?? fallback;
}
