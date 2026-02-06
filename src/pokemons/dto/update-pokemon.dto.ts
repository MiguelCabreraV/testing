import { PartialType } from '@nestjs/mapped-types';
import { CreatePokemonDto } from './create-pokemon.dto';
// PartialType: toma las mismas configuraciones, exceptuando que todas properties son opcionales
export class UpdatePokemonDto extends PartialType(CreatePokemonDto) {}
