// const input = `obbvb`;
// const input = 'vbgyor'
// const input = 'vvvvvv'

const waypoints = 'roygbv';

const input = `orbvbrvbovbrbvrbbvgbrroogroogbvrgrvgvbvobboovbobbogbgrrvrgrvbogvgbgvbobvrobrvggbrvvbovbvbvvrvovvgrvrgrgoovvgrogbvogvgbbvovgggrvgvgggogovvgoorvgovvvvgrvbgggorbgogbovovvggvgorvvvorbrbrrbbgogggboroggrrgbvrrrbovvrvggvbovgrrrvvovgoovvobovggrrvbvobbvrvggvbovbvgogbrrorogrbrvvgrvgoborbbroogogovvovvoogovbrrovvbobrvgvooovgvvobrovgvgvvbvgvbrbvvbrorvogbbrrgbbbgrbbgvggobrvbbboggororvvgbobvvoogbrgrogrrrvorvgborvbobvvrbbbrgbbrbvbvgbvvvggorvgrvrbgorogrvvrbvvogbobggvgvgrvggoogggvgvvrvbgvvgbvovvrbbrvggbbvvgbgbgoorgobbvbobrorvobvovvvrrgovrgvvbgggrrrggbgrgrrggvorvgvovobrgbvgrgggbvvogbgoovbgbgrbgvgrvbvrvvovvrvoborovvrrbvvgobbrborvogrvbbrgbrbrbrbbbgbbovvrbvgvvobgboogrrgvogrvoorvobgroovrrgrobvvgovbvovggrovovgvvbggrvrrgvgbbrvrbvrogbrgbvoovvbovovbrvrrororvvbbvrvbgvvgobbgvovvbvbogvvrrrvbbvvgvbrgborgrvrboovvgbvbrvbrvorrrorrrvvobovbobobrbbbgbgvgggbrgvrrvggrogvbgvbrrvbrbobrrvrgogooggovovvrrrobvgrgooggvgogrrooovgrovgvrbgvogovgvogorobogvgrrogbgvgovbvbbvbgbbvvgoovvvgrgvgbvoborrorvbbvbvgbvvogboogogvobgggroogro`;

const input_arr = input.split("");
let waypoints_arr = waypoints.split("")
let total_distance = 0;
let start = 'r';

input_arr.forEach((item) => {
  const start_position = waypoints_arr.indexOf(start);
  const end_position = waypoints_arr.indexOf(item);
    total_distance += end_position - start_position;
    if (start_position >= end_position)  total_distance +=  6;
  console.log(start, item, start_position, end_position, total_distance)
  start = item;
});

console.log(total_distance);
