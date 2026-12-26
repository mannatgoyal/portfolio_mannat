const __BP = (typeof process !== "undefined" && process.env && process.env.NEXT_PUBLIC_BASE_PATH) || "";
import * as THREE from 'three'

import Loader from './Utils/Loader.js'
import EventEmitter from './Utils/EventEmitter.js'

export default class Resources extends EventEmitter
{
    constructor()
    {
        super()

        this.loader = new Loader()
        this.items = {}

        this.loader.load([
            // Matcaps
            { name: 'matcapBeige', source: `${__BP}/models/matcaps/beige.png`, type: 'texture' },
            { name: 'matcapBlack', source: `${__BP}/models/matcaps/black.png`, type: 'texture' },
            { name: 'matcapOrange', source: `${__BP}/models/matcaps/orange.png`, type: 'texture' },
            { name: 'matcapRed', source: `${__BP}/models/matcaps/red.png`, type: 'texture' },
            { name: 'matcapWhite', source: `${__BP}/models/matcaps/white.png`, type: 'texture' },
            { name: 'matcapGreen', source: `${__BP}/models/matcaps/green.png`, type: 'texture' },
            { name: 'matcapBrown', source: `${__BP}/models/matcaps/brown.png`, type: 'texture' },
            { name: 'matcapGray', source: `${__BP}/models/matcaps/gray.png`, type: 'texture' },
            { name: 'matcapEmeraldGreen', source: `${__BP}/models/matcaps/emeraldGreen.png`, type: 'texture' },
            { name: 'matcapPurple', source: `${__BP}/models/matcaps/purple.png`, type: 'texture' },
            { name: 'matcapBlue', source: `${__BP}/models/matcaps/blue.png`, type: 'texture' },
            { name: 'matcapYellow', source: `${__BP}/models/matcaps/yellow.png`, type: 'texture' },
            { name: 'matcapMetal', source: `${__BP}/models/matcaps/metal.png`, type: 'texture' },
            // { name: 'matcapGold', source: `${__BP}/models/matcaps/gold.png`, type: 'texture' },

            // Intro
            { name: 'introStaticBase', source: `${__BP}/models/intro/static/base.glb` },
            { name: 'introStaticCollision', source: `${__BP}/models/intro/static/collision.glb` },
            { name: 'introStaticFloorShadow', source: `${__BP}/models/intro/static/floorShadow.png`, type: 'texture' },

            { name: 'introInstructionsLabels', source: `${__BP}/models/intro/instructions/labels.glb` },
            { name: 'introInstructionsArrows', source: `${__BP}/models/intro/instructions/arrows.png`, type: 'texture' },
            { name: 'introInstructionsControls', source: `${__BP}/models/intro/instructions/controls.png`, type: 'texture' },
            { name: 'introInstructionsOther', source: `${__BP}/models/intro/instructions/other.png`, type: 'texture' },

            { name: 'introArrowKeyBase', source: `${__BP}/models/intro/arrowKey/base.glb` },
            { name: 'introArrowKeyCollision', source: `${__BP}/models/intro/arrowKey/collision.glb` },

            { name: 'introBBase', source: `${__BP}/models/intro/b/base.glb` },
            { name: 'introBCollision', source: `${__BP}/models/intro/b/collision.glb` },

            { name: 'introRBase', source: `${__BP}/models/intro/r/base.glb` },
            { name: 'introRCollision', source: `${__BP}/models/intro/r/collision.glb` },

            { name: 'introUBase', source: `${__BP}/models/intro/u/base.glb` },
            { name: 'introUCollision', source: `${__BP}/models/intro/u/collision.glb` },

            { name: 'introNBase', source: `${__BP}/models/intro/n/base.glb` },
            { name: 'introNCollision', source: `${__BP}/models/intro/n/collision.glb` },

            { name: 'introOBase', source: `${__BP}/models/intro/o/base.glb` },
            { name: 'introOCollision', source: `${__BP}/models/intro/o/collision.glb` },

            { name: 'introSBase', source: `${__BP}/models/intro/s/base.glb` },
            { name: 'introSCollision', source: `${__BP}/models/intro/s/collision.glb` },

            { name: 'introIBase', source: `${__BP}/models/intro/i/base.glb` },
            { name: 'introICollision', source: `${__BP}/models/intro/i/collision.glb` },

            { name: 'introMBase', source: `${__BP}/models/intro/m/base.glb` },
            { name: 'introMCollision', source: `${__BP}/models/intro/m/collision.glb` },

            { name: 'introCreativeBase', source: `${__BP}/models/intro/creative/base.glb` },
            { name: 'introCreativeCollision', source: `${__BP}/models/intro/creative/collision.glb` },

            { name: 'introDevBase', source: `${__BP}/models/intro/dev/base.glb` },
            { name: 'introDevCollision', source: `${__BP}/models/intro/dev/collision.glb` },

            // Intro
            { name: 'crossroadsStaticBase', source: `${__BP}/models/crossroads/static/base.glb` },
            { name: 'crossroadsStaticCollision', source: `${__BP}/models/crossroads/static/collision.glb` },
            { name: 'crossroadsStaticFloorShadow', source: `${__BP}/models/crossroads/static/floorShadow.png`, type: 'texture' },

            // Car default
            { name: 'carDefaultChassis', source: `${__BP}/models/car/default/chassis.glb` },
            { name: 'carDefaultWheel', source: `${__BP}/models/car/default/wheel.glb` },
            { name: 'carDefaultBackLightsBrake', source: `${__BP}/models/car/default/backLightsBrake.glb` },
            { name: 'carDefaultBackLightsReverse', source: `${__BP}/models/car/default/backLightsReverse.glb` },
            { name: 'carDefaultAntena', source: `${__BP}/models/car/default/antena.glb` },
            // { name: 'carDefaultBunnyEarLeft', source: `${__BP}/models/car/default/bunnyEarLeft.glb` },
            // { name: 'carDefaultBunnyEarRight', source: `${__BP}/models/car/default/bunnyEarRight.glb` },

            // Car default
            { name: 'carCyberTruckChassis', source: `${__BP}/models/car/cyberTruck/chassis.glb` },
            { name: 'carCyberTruckWheel', source: `${__BP}/models/car/cyberTruck/wheel.glb` },
            { name: 'carCyberTruckBackLightsBrake', source: `${__BP}/models/car/cyberTruck/backLightsBrake.glb` },
            { name: 'carCyberTruckBackLightsReverse', source: `${__BP}/models/car/cyberTruck/backLightsReverse.glb` },
            { name: 'carCyberTruckAntena', source: `${__BP}/models/car/cyberTruck/antena.glb` },

            // Project
            { name: 'projectsBoardStructure', source: `${__BP}/models/projects/board/structure.glb` },
            { name: 'projectsBoardCollision', source: `${__BP}/models/projects/board/collision.glb` },
            { name: 'projectsBoardStructureFloorShadow', source: `${__BP}/models/projects/board/floorShadow.png`, type: 'texture' },
            { name: 'projectsBoardPlane', source: `${__BP}/models/projects/board/plane.glb` },

            { name: 'projectsDistinctionsAwwwardsBase', source: `${__BP}/models/projects/distinctions/awwwards/base.glb` },
            { name: 'projectsDistinctionsAwwwardsCollision', source: `${__BP}/models/projects/distinctions/awwwards/collision.glb` },
            { name: 'projectsDistinctionsFWABase', source: `${__BP}/models/projects/distinctions/fwa/base.glb` },
            { name: 'projectsDistinctionsFWACollision', source: `${__BP}/models/projects/distinctions/fwa/collision.glb` },
            { name: 'projectsDistinctionsCSSDABase', source: `${__BP}/models/projects/distinctions/cssda/base.glb` },
            { name: 'projectsDistinctionsCSSDACollision', source: `${__BP}/models/projects/distinctions/cssda/collision.glb` },

            { name: 'projectsLuniFloor', source: `${__BP}/models/projects/luni/floorTexture.webp`, type: 'texture' },
            { name: 'projectsBonhomme10ansFloor', source: `${__BP}/models/projects/bonhomme10ans/floorTexture.webp`, type: 'texture' },
            { name: 'projectsThreejsJourneyFloor', source: `${__BP}/models/projects/threejsJourney/floorTexture.webp`, type: 'texture' },
            { name: 'projectsMadboxFloor', source: `${__BP}/models/projects/madbox/floorTexture.png`, type: 'texture' },
            { name: 'projectsScoutFloor', source: `${__BP}/models/projects/scout/floorTexture.png`, type: 'texture' },
            { name: 'projectsChartogneFloor', source: `${__BP}/models/projects/chartogne/floorTexture.png`, type: 'texture' },
            // { name: 'projectsZenlyFloor', source: `${__BP}/models/projects/zenly/floorTexture.png`, type: 'texture' },
            { name: 'projectsCitrixRedbullFloor', source: `${__BP}/models/projects/citrixRedbull/floorTexture.png`, type: 'texture' },
            { name: 'projectsPriorHoldingsFloor', source: `${__BP}/models/projects/priorHoldings/floorTexture.png`, type: 'texture' },
            { name: 'projectsOranoFloor', source: `${__BP}/models/projects/orano/floorTexture.png`, type: 'texture' },
            // { name: 'projectsGleecChatFloor', source: `${__BP}/models/projects/gleecChat/floorTexture.png`, type: 'texture' },
            // { name: 'projectsKepplerFloor', source: `${__BP}/models/projects/keppler/floorTexture.png`, type: 'texture' },

            // Information
            { name: 'informationStaticBase', source: `${__BP}/models/information/static/base.glb` },
            { name: 'informationStaticCollision', source: `${__BP}/models/information/static/collision.glb` },
            { name: 'informationStaticFloorShadow', source: `${__BP}/models/information/static/floorShadow.png`, type: 'texture' },

            { name: 'informationBaguetteBase', source: `${__BP}/models/information/baguette/base.glb` },
            { name: 'informationBaguetteCollision', source: `${__BP}/models/information/baguette/collision.glb` },

            { name: 'informationContactTwitterLabel', source: `${__BP}/models/information/static/contactTwitterLabel.png`, type: 'texture' },
            { name: 'informationContactGithubLabel', source: `${__BP}/models/information/static/contactGithubLabel.png`, type: 'texture' },
            { name: 'informationContactLinkedinLabel', source: `${__BP}/models/information/static/contactLinkedinLabel.png`, type: 'texture' },
            { name: 'informationContactMailLabel', source: `${__BP}/models/information/static/contactMailLabel.png`, type: 'texture' },

            { name: 'informationActivities', source: `${__BP}/models/information/static/activities.png`, type: 'texture' },

            // Playground
            { name: 'playgroundStaticBase', source: `${__BP}/models/playground/static/base.glb` },
            { name: 'playgroundStaticCollision', source: `${__BP}/models/playground/static/collision.glb` },
            { name: 'playgroundStaticFloorShadow', source: `${__BP}/models/playground/static/floorShadow.png`, type: 'texture' },

            // Brick
            { name: 'brickBase', source: `${__BP}/models/brick/base.glb` },
            { name: 'brickCollision', source: `${__BP}/models/brick/collision.glb` },

            // Horn
            { name: 'hornBase', source: `${__BP}/models/horn/base.glb` },
            { name: 'hornCollision', source: `${__BP}/models/horn/collision.glb` },

            // // Distinction A
            // { name: 'distinctionAStaticBase', source: `${__BP}/models/distinctionA/static/base.glb` },
            // { name: 'distinctionAStaticCollision', source: `${__BP}/models/distinctionA/static/collision.glb` },
            // { name: 'distinctionAStaticFloorShadow', source: `${__BP}/models/distinctionA/static/floorShadow.png`, type: 'texture' },

            // // Distinction B
            // { name: 'distinctionBStaticBase', source: `${__BP}/models/distinctionB/static/base.glb` },
            // { name: 'distinctionBStaticCollision', source: `${__BP}/models/distinctionB/static/collision.glb` },
            // { name: 'distinctionBStaticFloorShadow', source: `${__BP}/models/distinctionB/static/floorShadow.png`, type: 'texture' },

            // // Distinction C
            // { name: 'distinctionCStaticBase', source: `${__BP}/models/distinctionC/static/base.glb` },
            // { name: 'distinctionCStaticCollision', source: `${__BP}/models/distinctionC/static/collision.glb` },
            // { name: 'distinctionCStaticFloorShadow', source: `${__BP}/models/distinctionC/static/floorShadow.png`, type: 'texture' },

            // // Cone
            // { name: 'coneBase', source: `${__BP}/models/cone/base.glb` },
            // { name: 'coneCollision', source: `${__BP}/models/cone/collision.glb` },

            // // Awwwards trophy
            // { name: 'awwwardsTrophyBase', source: `${__BP}/models/awwwardsTrophy/base.glb` },
            // { name: 'awwwardsTrophyCollision', source: `${__BP}/models/awwwardsTrophy/collision.glb` },

            // Webby trophy
            { name: 'webbyTrophyBase', source: `${__BP}/models/webbyTrophy/base.glb` },
            { name: 'webbyTrophyCollision', source: `${__BP}/models/webbyTrophy/collision.glb` },

            // Lemon
            { name: 'lemonBase', source: `${__BP}/models/lemon/base.glb` },
            { name: 'lemonCollision', source: `${__BP}/models/lemon/collision.glb` },

            // Bownling ball
            { name: 'bowlingBallBase', source: `${__BP}/models/bowlingBall/base.glb` },
            { name: 'bowlingBallCollision', source: `${__BP}/models/bowlingBall/collision.glb` },

            // Bownling ball
            { name: 'bowlingPinBase', source: `${__BP}/models/bowlingPin/base.glb` },
            { name: 'bowlingPinCollision', source: `${__BP}/models/bowlingPin/collision.glb` },

            // Areas
            { name: 'areaKeyEnter', source: `${__BP}/models/area/keyEnter.png`, type: 'texture' },
            { name: 'areaEnter', source: `${__BP}/models/area/enter.png`, type: 'texture' },
            { name: 'areaOpen', source: `${__BP}/models/area/open.png`, type: 'texture' },
            { name: 'areaReset', source: `${__BP}/models/area/reset.png`, type: 'texture' },
            { name: 'areaQuestionMark', source: `${__BP}/models/area/questionMark.png`, type: 'texture' },

            // Tiles
            { name: 'tilesABase', source: `${__BP}/models/tiles/a/base.glb` },
            { name: 'tilesACollision', source: `${__BP}/models/tiles/a/collision.glb` },

            { name: 'tilesBBase', source: `${__BP}/models/tiles/b/base.glb` },
            { name: 'tilesBCollision', source: `${__BP}/models/tiles/b/collision.glb` },

            { name: 'tilesCBase', source: `${__BP}/models/tiles/c/base.glb` },
            { name: 'tilesCCollision', source: `${__BP}/models/tiles/c/collision.glb` },

            { name: 'tilesDBase', source: `${__BP}/models/tiles/d/base.glb` },
            { name: 'tilesDCollision', source: `${__BP}/models/tiles/d/collision.glb` },

            { name: 'tilesEBase', source: `${__BP}/models/tiles/e/base.glb` },
            { name: 'tilesECollision', source: `${__BP}/models/tiles/e/collision.glb` },

            // Konami
            { name: 'konamiLabel', source: `${__BP}/models/konami/label.png`, type: 'texture' },
            { name: 'konamiLabelTouch', source: `${__BP}/models/konami/label-touch.png`, type: 'texture' },

            // Wigs
            { name: 'wig1', source: `${__BP}/models/wigs/wig1.glb` },
            { name: 'wig2', source: `${__BP}/models/wigs/wig2.glb` },
            { name: 'wig3', source: `${__BP}/models/wigs/wig3.glb` },
            { name: 'wig4', source: `${__BP}/models/wigs/wig4.glb` },

            // // Egg
            // { name: 'eggBase', source: `${__BP}/models/egg/base.glb` },
            // { name: 'eggCollision', source: `${__BP}/models/egg/collision.glb` },
        ])

        this.loader.on('fileEnd', (_resource, _data) =>
        {
            this.items[_resource.name] = _data

            // Texture
            if(_resource.type === 'texture')
            {
                const texture = new THREE.Texture(_data)
                texture.needsUpdate = true

                this.items[`${_resource.name}Texture`] = texture
            }

            // Trigger progress
            this.trigger('progress', [this.loader.loaded / this.loader.toLoad])
        })

        this.loader.on('end', () =>
        {
            // Trigger ready
            this.trigger('ready')
        })
    }
}
