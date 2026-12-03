def finalize_instructions(instructions: str) -> str:
    import re

    # find all reds
    reds = re.findall(r"r", instructions)
    red_items = ""
    for red in reds:
        red_items += red

    # find all violets
    violets = re.findall(r"v", instructions)
    violet_items = ""
    for violet in violets:
        violet_items += violet

    # find all blues
    blues = re.findall(r"b", instructions)
    blue_items = ""
    for blue in blues:
        blue_items += blue

    # find all greens
    greens = re.findall(r"g", instructions)
    green_items = ""
    for green in greens:
        green_items += green

    # find all yellows
    yellows = re.findall(r"y", instructions)
    yellow_items = ""
    for yellow in yellows:
        yellow_items += yellow

    # find all oranges
    oranges = re.findall(r"o", instructions)
    orange_items = ""
    for orange in oranges:
        orange_items += orange

    instructions_str = red_items + violet_items + blue_items + green_items + yellow_items + orange_items

    return instructions_str

result = finalize_instructions("brgvvbbrbvgbgbrggoogrrrgvborrbrrrogrvbgobrrrgrbgrbvgrvrrgbbbrgrvgbrgbbgoogbrgggrvrrrrrrvrbbogbbbvroovgrggvobrgbrorbogorbbbovoorogrrbgvrgrrroobrvrorrgggvbovbrbgrgbroovrogogrbgbvgoggvobgrvbvgoogroorgbrrvvrbgrgvovbgggvooorgrrvbbrbgbgbbrogogbovrrbborvrgogrogovrrbvrgrbggrrggggrbgbrvogbggrvgvrrbobrovgvbrvgbrobrrrrrbgrrbvrogrboogrorrbvbgrggrrbrrbborrrbgvgrbrgogvorrgbbgbgobvgrgbbggrrbrrbggrvgggvrovrroggrorrrvgrvovvvrrbbbrbrvbbvrrorgborbbgrggrbvvgvbbbgrbgoovvbgbvgogovrvrgggbggrorgggrrbboboobogrbbrrvgrbgbbvrbrogogbgrbbgvgorogbvgrgobvrvgooovrgovgrvgrgvbbbvggggrrrggoobvvvvrorvbgogrrbgbbrgvgrvbvggogbogvrrgrvobborvbrorborbrvgrrrroggggvggvgggbgbvbbrooggvgbbovrovrbrrroogobvobrvrggvgogororbggoobggbbooboovrvogorvvbggrbgrbrbgoggbbvrogoorogrgbbggorgbggggogbovrrgrbrobrgroobbggbgbrrgrrrbgbrgbbrvggrbvgroogrrrrrbbrgvgvgorovvvobbgoobovvrvgobroggbgbgbbbvrggbgorogogvrgggoboogvvvrrbbogorgrgrrorrrgrrrrvrgbrbbgrrgvggvogogbvororrrobggrrogovbbrobogbbovrrgrgvgrrrorvgbrbbgbgrvorrrbvoovrggbvbgrgvrorvobvgrrgvgrrovbrbgvbbobgrggogbborrrrbrrbbgogovrrrogoggrovrrgrrvgvggvgrobbobvoovrggo")
print(result)