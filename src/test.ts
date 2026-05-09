import { Color, Dimmer, Movement } from "./fixture/attribute";
import type { FixtureGroup } from "./fixture/group";
import { Is } from "./common";

function x(group: FixtureGroup) {
    group
        .filter(Is.inZone('truss'))
        .filter(l => l.has('movement') && l.has('dimmer'))
        .set(Color.BLUE)
        .set(Movement.HOME)
        .set(Dimmer._50)
}