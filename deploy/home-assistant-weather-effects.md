# Home Assistant entities for the weather effects (0.79.0)

The scenery computes nothing by itself: Home Assistant prepares each value, the page only draws it.
The effects below need the following entities. Their ids are set in `public/config.js` (`entites`), and can be
overridden in `local.js`. A missing entity simply turns its effect off.

| Key in `entites` | Default entity | State expected |
| --- | --- | --- |
| `solMouille` | `sensor.tp_decor_sol_mouille` | Wet ground, 0 to 3: dry, wet, puddles, large puddles. From an outdoor rain or moisture sensor and the rain fallen at a weather station. |
| `ilPleut` | `sensor.tp_decor_il_pleut` | `on` when it really rains at home (rain sensor wet and the station measures falling rain), else `off`. |
| `cielSombre` | `sensor.tp_decor_ciel_sombre` | Real darkness of the sky, 0 to 1, from an outdoor light sensor compared with a clear day at the same sun elevation. |
| `ecartNormale` | `sensor.tp_decor_ecart_a_la_normale` | A sentence shown as is on the Weather page, such as "Maximum 1° : 6° de plus que la normale". |
| `forcePrecip` | `sensor.tp_decor_force_des_precipitations` | `rien`, `faible`, `moyenne`, `normale` or `forte`, followed by ` averses` for showers. |
| `verglas` | `sensor.tp_decor_verglas` | Freezing rain glaze, 0 to 1: grows while it rains at zero or below, melts above zero. |
| `rosee` | `sensor.tp_decor_rosee_et_brume` | Words among `rosee` (dew), `gelee` (hoar frost), `brume` (mist), or `rien`. From temperature, dew point, wind and sun elevation. |
| `tempete` | `sensor.tp_decor_neige_de_la_tempete` | Centimetres of snow fallen in the current storm; goes back down slowly afterwards. |
| `bientot` | `input_text.tp_decor_bientot` | `type|hours|drop|sentence`, written by an automation from the hourly forecast: `type` is `neige`, `pluie`, `fin-neige`, `fin-pluie` or `rien`; `hours` until it happens; `drop` is the pressure fall forecast over three hours, in hPa; `sentence` is shown as is ("Neige vers 19 h"). |

The weather vane, the bending firs, the shadows, the thaw and the day preview use entities the scenery already had
(wind direction and gusts, sun position, temperature, snow on the ground, daily forecast).

Every value has a test key in the URL, for instance:
`#decor=meteo:snowy,force:forte_averses,tempete:12,glace:0.7,rosee:gelee_brume,sol:3,pleut:on,sombre:0.8,vient:neige,vienth:2,chute:6,rafale:50,dir:90`
