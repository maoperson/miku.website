import motd_json from '../data/motd.json';

function get_random_motd(): string {
  let i = Math.floor(Math.random() * motd_json.length);
  return motd_json.at(i)!;
}

export default get_random_motd();