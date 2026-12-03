//this file handles everything a screen might ask abt pets and enforce rules abt them
//imports needed
import {
  ApiError,
  request,
  requireUser,
  requirePet,
  requireItem, 
  newId
} from './client';
//./ means "this same folder" (api)

import {
  applyAction,
  DEFAULT_STATS
} from '../utils/petActions'; 
//../ means "go up one folder" (from api up to src)

//List every pet that belongs to me
export function getPets(){ //By default, everything in a JS file is private to that file, so EXPORT allows imports on other files.
    return request('GET', '/api/pets', (db) => {
    const user = ___;                              // blank 1
    return db.pets.filter((pet) => ___);           // blank 2
  });
}