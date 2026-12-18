import { c as e, l as t, o as n } from "./productStateStore.js";
import { n as r, t as i } from "./applyEdit.js";
import { S as a } from "./downloadStore.js";
import { N as o } from "./notificationStore.js";
var s = {
    cloudPs5: {
      current: {
        buttons: {},
        rumble: { enabled: !0, intensity: 1 },
        sticks: {
          left: {
            antiDeadzone: 0,
            curve: { exponent: 1, preset: `linear`, style: `circular` },
            deadzoneShape: `circle`,
            innerDeadzone: 0,
            invertX: !1,
            invertY: !1,
            outerDeadzone: 1,
            outputMapping: `native`,
          },
          right: {
            antiDeadzone: 0,
            curve: { exponent: 1, preset: `linear`, style: `circular` },
            deadzoneShape: `circle`,
            innerDeadzone: 0,
            invertX: !1,
            invertY: !1,
            outerDeadzone: 1,
            outputMapping: `native`,
          },
        },
        triggers: {
          left: { deadzone: 0, digitalThreshold: 0.5, maxThreshold: 1, mode: `analog` },
          right: { deadzone: 0, digitalThreshold: 0.5, maxThreshold: 1, mode: `analog` },
        },
      },
      imported: {
        buttons: { P1: { key: `Tab`, type: `keyboard` } },
        rumble: { enabled: !0, intensity: 1 },
        sticks: {
          left: {
            antiDeadzone: 0,
            curve: { exponent: 1, preset: `linear`, style: `circular` },
            deadzoneShape: `circle`,
            innerDeadzone: 0,
            invertX: !1,
            invertY: !1,
            outerDeadzone: 1,
            outputMapping: `native`,
          },
          right: {
            antiDeadzone: 0,
            curve: { exponent: 1, preset: `linear`, style: `circular` },
            deadzoneShape: `circle`,
            innerDeadzone: 0,
            invertX: !1,
            invertY: !1,
            outerDeadzone: 1,
            outputMapping: `native`,
          },
        },
        triggers: {
          left: { deadzone: 0, digitalThreshold: 0.5, maxThreshold: 1, mode: `analog` },
          right: { deadzone: 0, digitalThreshold: 1, maxThreshold: 1, mode: `digital` },
        },
      },
      report: [
        {
          reason: { code: `gyro` },
          status: `skipped`,
          steamSetting: `mode`,
          steamValue: `gyro_to_mouse`,
          target: { area: `config` },
        },
        {
          reason: { code: `trackpad` },
          status: `skipped`,
          steamSetting: `center_trackpad`,
          steamValue: `single_button`,
          target: { area: `config` },
        },
        {
          reason: { code: `calibrationDeadzone` },
          status: `skipped`,
          steamSetting: `deadzone_enable_type`,
          steamValue: `1`,
          target: { area: `stick`, field: `innerDeadzone`, side: `left` },
        },
        {
          reason: { code: `calibrationDeadzone` },
          status: `skipped`,
          steamSetting: `deadzone_enable_type`,
          steamValue: `1`,
          target: { area: `stick`, field: `outerDeadzone`, side: `left` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `deadzone_shape`,
          steamValue: null,
          target: { area: `stick`, field: `deadzoneShape`, side: `left` },
        },
        {
          reason: { code: `noSquareOutput` },
          status: `notSet`,
          steamSetting: null,
          steamValue: null,
          target: { area: `stick`, field: `outputMapping`, side: `left` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `anti_deadzone`,
          steamValue: null,
          target: { area: `stick`, field: `antiDeadzone`, side: `left` },
        },
        {
          reason: { code: `customCurveScaleUnknown` },
          status: `skipped`,
          steamSetting: `custom_curve_exponent`,
          steamValue: `35`,
          target: { area: `stick`, field: `curve`, side: `left` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `acceleration_axis_style`,
          steamValue: null,
          target: { area: `stick`, field: `curveStyle`, side: `left` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `invert_x`,
          steamValue: null,
          target: { area: `stick`, field: `invertX`, side: `left` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `invert_y`,
          steamValue: null,
          target: { area: `stick`, field: `invertY`, side: `left` },
        },
        {
          reason: { code: `singleAxisOutput` },
          status: `skipped`,
          steamSetting: `output_axis`,
          steamValue: `1`,
          target: { area: `stick`, field: `mode`, side: `left` },
        },
        {
          reason: { code: `outputMouse` },
          status: `skipped`,
          steamSetting: `output_joystick`,
          steamValue: `2`,
          target: { area: `stick`, field: `mode`, side: `right` },
        },
        {
          reason: { code: `outputSwapped` },
          status: `skipped`,
          steamSetting: `output_trigger`,
          steamValue: `2`,
          target: { area: `trigger`, field: `mode`, side: `left` },
        },
        {
          reason: { code: `analogOutputOff` },
          status: `mapped`,
          steamSetting: `output_trigger`,
          steamValue: `0`,
          target: { area: `trigger`, field: `mode`, side: `right` },
        },
        {
          reason: { code: `fullPullOnly` },
          status: `approximated`,
          steamSetting: `click`,
          steamValue: `Full_Press`,
          target: { area: `trigger`, field: `digitalThreshold`, side: `right` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `button_a`,
          steamValue: null,
          target: { area: `button`, button: `A` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `button_b`,
          steamValue: null,
          target: { area: `button`, button: `B` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `button_x`,
          steamValue: null,
          target: { area: `button`, button: `X` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `button_y`,
          steamValue: null,
          target: { area: `button`, button: `Y` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `left_bumper`,
          steamValue: null,
          target: { area: `button`, button: `LB` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `right_bumper`,
          steamValue: null,
          target: { area: `button`, button: `RB` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `button_menu`,
          steamValue: null,
          target: { area: `button`, button: `Back` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `button_escape`,
          steamValue: null,
          target: { area: `button`, button: `Start` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `click`,
          steamValue: null,
          target: { area: `button`, button: `LS` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `click`,
          steamValue: null,
          target: { area: `button`, button: `RS` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `dpad_north`,
          steamValue: null,
          target: { area: `button`, button: `DUp` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `dpad_south`,
          steamValue: null,
          target: { area: `button`, button: `DDown` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `dpad_west`,
          steamValue: null,
          target: { area: `button`, button: `DLeft` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `dpad_east`,
          steamValue: null,
          target: { area: `button`, button: `DRight` },
        },
        {
          reason: { code: `remapped` },
          status: `mapped`,
          steamSetting: `click`,
          steamValue: `key_press TAB, Scoreboard`,
          target: { area: `button`, button: `P1` },
        },
      ],
      source: {
        controllerType: `controller_ps5`,
        playstation: !0,
        location: `userdata/12345678/241100/remote/controller_config/252950/controller_ps5.vdf`,
        modifiedUnixMs: 179e10,
        origin: `cloud`,
        title: `Cloud copy (PS5)`,
      },
      variants: [
        {
          controllerType: `controller_xboxone`,
          playstation: !1,
          location: `steamapps/common/Steam Controller Configs/12345678/config/252950/controller_xboxone.vdf`,
          modifiedUnixMs: 17937e8,
          origin: `user`,
          title: `RL pro tune`,
        },
        {
          controllerType: `controller_ps5`,
          playstation: !0,
          location: `userdata/12345678/241100/remote/controller_config/252950/controller_ps5.vdf`,
          modifiedUnixMs: 179e10,
          origin: `cloud`,
          title: `Cloud copy (PS5)`,
        },
      ],
    },
    template: {
      current: {
        buttons: {},
        rumble: { enabled: !0, intensity: 1 },
        sticks: {
          left: {
            antiDeadzone: 0,
            curve: { exponent: 1, preset: `linear`, style: `circular` },
            deadzoneShape: `circle`,
            innerDeadzone: 0,
            invertX: !1,
            invertY: !1,
            outerDeadzone: 1,
            outputMapping: `native`,
          },
          right: {
            antiDeadzone: 0,
            curve: { exponent: 1, preset: `linear`, style: `circular` },
            deadzoneShape: `circle`,
            innerDeadzone: 0,
            invertX: !1,
            invertY: !1,
            outerDeadzone: 1,
            outputMapping: `native`,
          },
        },
        triggers: {
          left: { deadzone: 0, digitalThreshold: 0.5, maxThreshold: 1, mode: `analog` },
          right: { deadzone: 0, digitalThreshold: 0.5, maxThreshold: 1, mode: `analog` },
        },
      },
      imported: {
        buttons: {
          P1: { button: `Y`, type: `gamepad` },
          P2: { button: `A`, type: `gamepad` },
          P3: { button: `X`, type: `gamepad` },
          P4: { button: `B`, type: `gamepad` },
        },
        rumble: { enabled: !0, intensity: 1 },
        sticks: {
          left: {
            antiDeadzone: 0,
            curve: { exponent: 1, preset: `linear`, style: `circular` },
            deadzoneShape: `circle`,
            innerDeadzone: 0,
            invertX: !1,
            invertY: !1,
            outerDeadzone: 1,
            outputMapping: `native`,
          },
          right: {
            antiDeadzone: 0,
            curve: { exponent: 1, preset: `linear`, style: `circular` },
            deadzoneShape: `circle`,
            innerDeadzone: 0,
            invertX: !1,
            invertY: !1,
            outerDeadzone: 1,
            outputMapping: `native`,
          },
        },
        triggers: {
          left: { deadzone: 0, digitalThreshold: 0.5, maxThreshold: 1, mode: `analog` },
          right: { deadzone: 0, digitalThreshold: 0.5, maxThreshold: 1, mode: `analog` },
        },
      },
      report: [
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `deadzone_inner_radius`,
          steamValue: null,
          target: { area: `stick`, field: `innerDeadzone`, side: `left` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `deadzone_outer_radius`,
          steamValue: null,
          target: { area: `stick`, field: `outerDeadzone`, side: `left` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `deadzone_shape`,
          steamValue: null,
          target: { area: `stick`, field: `deadzoneShape`, side: `left` },
        },
        {
          reason: { code: `noSquareOutput` },
          status: `notSet`,
          steamSetting: null,
          steamValue: null,
          target: { area: `stick`, field: `outputMapping`, side: `left` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `anti_deadzone`,
          steamValue: null,
          target: { area: `stick`, field: `antiDeadzone`, side: `left` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `curve_exponent`,
          steamValue: null,
          target: { area: `stick`, field: `curve`, side: `left` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `acceleration_axis_style`,
          steamValue: null,
          target: { area: `stick`, field: `curveStyle`, side: `left` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `invert_x`,
          steamValue: null,
          target: { area: `stick`, field: `invertX`, side: `left` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `invert_y`,
          steamValue: null,
          target: { area: `stick`, field: `invertY`, side: `left` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `deadzone_inner_radius`,
          steamValue: null,
          target: { area: `stick`, field: `innerDeadzone`, side: `right` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `deadzone_outer_radius`,
          steamValue: null,
          target: { area: `stick`, field: `outerDeadzone`, side: `right` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `deadzone_shape`,
          steamValue: null,
          target: { area: `stick`, field: `deadzoneShape`, side: `right` },
        },
        {
          reason: { code: `noSquareOutput` },
          status: `notSet`,
          steamSetting: null,
          steamValue: null,
          target: { area: `stick`, field: `outputMapping`, side: `right` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `anti_deadzone`,
          steamValue: null,
          target: { area: `stick`, field: `antiDeadzone`, side: `right` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `curve_exponent`,
          steamValue: null,
          target: { area: `stick`, field: `curve`, side: `right` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `acceleration_axis_style`,
          steamValue: null,
          target: { area: `stick`, field: `curveStyle`, side: `right` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `invert_x`,
          steamValue: null,
          target: { area: `stick`, field: `invertX`, side: `right` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `invert_y`,
          steamValue: null,
          target: { area: `stick`, field: `invertY`, side: `right` },
        },
        {
          reason: { code: `sameChoice` },
          status: `mapped`,
          steamSetting: `output_trigger`,
          steamValue: `1`,
          target: { area: `trigger`, field: `mode`, side: `left` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `deadzone_inner_radius`,
          steamValue: null,
          target: { area: `trigger`, field: `deadzone`, side: `left` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `deadzone_outer_radius`,
          steamValue: null,
          target: { area: `trigger`, field: `maxThreshold`, side: `left` },
        },
        {
          reason: { code: `sameChoice` },
          status: `mapped`,
          steamSetting: `output_trigger`,
          steamValue: `2`,
          target: { area: `trigger`, field: `mode`, side: `right` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `deadzone_inner_radius`,
          steamValue: null,
          target: { area: `trigger`, field: `deadzone`, side: `right` },
        },
        {
          reason: { code: `notInSteamConfig` },
          status: `notSet`,
          steamSetting: `deadzone_outer_radius`,
          steamValue: null,
          target: { area: `trigger`, field: `maxThreshold`, side: `right` },
        },
        {
          reason: { code: `sendsItself` },
          status: `mapped`,
          steamSetting: `button_a`,
          steamValue: `xinput_button A`,
          target: { area: `button`, button: `A` },
        },
        {
          reason: { code: `sendsItself` },
          status: `mapped`,
          steamSetting: `button_b`,
          steamValue: `xinput_button B`,
          target: { area: `button`, button: `B` },
        },
        {
          reason: { code: `sendsItself` },
          status: `mapped`,
          steamSetting: `button_x`,
          steamValue: `xinput_button X`,
          target: { area: `button`, button: `X` },
        },
        {
          reason: { code: `sendsItself` },
          status: `mapped`,
          steamSetting: `button_y`,
          steamValue: `xinput_button Y`,
          target: { area: `button`, button: `Y` },
        },
        {
          reason: { code: `sendsItself` },
          status: `mapped`,
          steamSetting: `left_bumper`,
          steamValue: `xinput_button shoulder_left`,
          target: { area: `button`, button: `LB` },
        },
        {
          reason: { code: `sendsItself` },
          status: `mapped`,
          steamSetting: `right_bumper`,
          steamValue: `xinput_button shoulder_right`,
          target: { area: `button`, button: `RB` },
        },
        {
          reason: { code: `sendsItself` },
          status: `mapped`,
          steamSetting: `button_menu`,
          steamValue: `xinput_button select`,
          target: { area: `button`, button: `Back` },
        },
        {
          reason: { code: `sendsItself` },
          status: `mapped`,
          steamSetting: `button_escape`,
          steamValue: `xinput_button start`,
          target: { area: `button`, button: `Start` },
        },
        {
          reason: { code: `sendsItself` },
          status: `mapped`,
          steamSetting: `click`,
          steamValue: `xinput_button JOYSTICK_LEFT`,
          target: { area: `button`, button: `LS` },
        },
        {
          reason: { code: `sendsItself` },
          status: `mapped`,
          steamSetting: `click`,
          steamValue: `xinput_button JOYSTICK_RIGHT`,
          target: { area: `button`, button: `RS` },
        },
        {
          reason: { code: `sendsItself` },
          status: `mapped`,
          steamSetting: `dpad_north`,
          steamValue: `xinput_button DPAD_UP`,
          target: { area: `button`, button: `DUp` },
        },
        {
          reason: { code: `sendsItself` },
          status: `mapped`,
          steamSetting: `dpad_south`,
          steamValue: `xinput_button DPAD_DOWN`,
          target: { area: `button`, button: `DDown` },
        },
        {
          reason: { code: `sendsItself` },
          status: `mapped`,
          steamSetting: `dpad_west`,
          steamValue: `xinput_button DPAD_LEFT`,
          target: { area: `button`, button: `DLeft` },
        },
        {
          reason: { code: `sendsItself` },
          status: `mapped`,
          steamSetting: `dpad_east`,
          steamValue: `xinput_button DPAD_RIGHT`,
          target: { area: `button`, button: `DRight` },
        },
        {
          reason: { code: `remapped` },
          status: `mapped`,
          steamSetting: `button_back_left`,
          steamValue: `xinput_button y`,
          target: { area: `button`, button: `P1` },
        },
        {
          reason: { code: `remapped` },
          status: `mapped`,
          steamSetting: `button_back_right`,
          steamValue: `xinput_button a`,
          target: { area: `button`, button: `P2` },
        },
        {
          reason: { code: `remapped` },
          status: `mapped`,
          steamSetting: `button_back_left_upper`,
          steamValue: `xinput_button x`,
          target: { area: `button`, button: `P3` },
        },
        {
          reason: { code: `remapped` },
          status: `mapped`,
          steamSetting: `button_back_right_upper`,
          steamValue: `xinput_button b`,
          target: { area: `button`, button: `P4` },
        },
      ],
      source: {
        controllerType: `controller_xboxone`,
        playstation: !1,
        location: `controller_base/templates/controller_xboxone_gamepad_joystick.vdf`,
        modifiedUnixMs: 178e10,
        origin: `template`,
        title: `Gamepad`,
      },
      variants: [
        {
          controllerType: `controller_xboxone`,
          playstation: !1,
          location: `controller_base/templates/controller_xboxone_gamepad_joystick.vdf`,
          modifiedUnixMs: 178e10,
          origin: `template`,
          title: `Gamepad`,
        },
      ],
    },
    user: JSON.parse(
      `{"current":{"buttons":{},"rumble":{"enabled":true,"intensity":1.0},"sticks":{"left":{"antiDeadzone":0.0,"curve":{"exponent":1.0,"preset":"linear","style":"circular"},"deadzoneShape":"circle","innerDeadzone":0.0,"invertX":false,"invertY":false,"outerDeadzone":1.0,"outputMapping":"native"},"right":{"antiDeadzone":0.0,"curve":{"exponent":1.0,"preset":"linear","style":"circular"},"deadzoneShape":"circle","innerDeadzone":0.0,"invertX":false,"invertY":false,"outerDeadzone":1.0,"outputMapping":"native"}},"triggers":{"left":{"deadzone":0.0,"digitalThreshold":0.5,"maxThreshold":1.0,"mode":"analog"},"right":{"deadzone":0.0,"digitalThreshold":0.5,"maxThreshold":1.0,"mode":"analog"}}},"imported":{"buttons":{"B":{"button":"X","type":"gamepad"},"DLeft":{"button":"Left","type":"mouse"},"DRight":{"type":"none"},"DUp":{"key":"F5","type":"keyboard"},"P1":{"button":"B","type":"gamepad"},"X":{"key":"Space","type":"keyboard"}},"rumble":{"enabled":true,"intensity":1.0},"sticks":{"left":{"antiDeadzone":0.1000091555528428,"curve":{"exponent":0.6,"preset":"aggressive","style":"circular"},"deadzoneShape":"square","innerDeadzone":0.0499893185216834,"invertX":false,"invertY":false,"outerDeadzone":0.8999908444471572,"outputMapping":"native"},"right":{"antiDeadzone":0.0,"curve":{"exponent":1.0,"preset":"linear","style":"perAxis"},"deadzoneShape":"cross","innerDeadzone":0.0,"invertX":false,"invertY":true,"outerDeadzone":1.0,"outputMapping":"native"}},"triggers":{"left":{"deadzone":0.030518509475997192,"digitalThreshold":0.5,"maxThreshold":0.9460737937559129,"mode":"analog"},"right":{"deadzone":0.0,"digitalThreshold":0.2999969481490524,"maxThreshold":1.0,"mode":"digital"}}},"report":[{"reason":{"code":"actionSets","count":1},"status":"skipped","steamSetting":"preset","steamValue":null,"target":{"area":"config"}},{"reason":{"code":"actionLayers","count":1},"status":"skipped","steamSetting":"action_layers","steamValue":null,"target":{"area":"config"}},{"reason":{"code":"modeShifts","count":1},"status":"skipped","steamSetting":"modeshift","steamValue":null,"target":{"area":"config"}},{"reason":{"code":"scaledFromShort"},"status":"mapped","steamSetting":"deadzone_inner_radius","steamValue":"1638","target":{"area":"stick","field":"innerDeadzone","side":"left"}},{"reason":{"code":"scaledFromShort"},"status":"mapped","steamSetting":"deadzone_outer_radius","steamValue":"29490","target":{"area":"stick","field":"outerDeadzone","side":"left"}},{"reason":{"code":"sameChoice"},"status":"mapped","steamSetting":"deadzone_shape","steamValue":"2","target":{"area":"stick","field":"deadzoneShape","side":"left"}},{"reason":{"code":"noSquareOutput"},"status":"notSet","steamSetting":null,"steamValue":null,"target":{"area":"stick","field":"outputMapping","side":"left"}},{"reason":{"code":"antiDeadzoneScaleAssumed"},"status":"approximated","steamSetting":"anti_deadzone","steamValue":"3277","target":{"area":"stick","field":"antiDeadzone","side":"left"}},{"reason":{"code":"antiDeadzoneBuffer"},"status":"skipped","steamSetting":"anti_deadzone_buffer","steamValue":"500","target":{"area":"stick","field":"antiDeadzone","side":"left"}},{"reason":{"code":"curveByName","exponent":0.6},"status":"approximated","steamSetting":"curve_exponent","steamValue":"1","target":{"area":"stick","field":"curve","side":"left"}},{"reason":{"code":"sameChoice"},"status":"mapped","steamSetting":"acceleration_axis_style","steamValue":"1","target":{"area":"stick","field":"curveStyle","side":"left"}},{"reason":{"code":"notInSteamConfig"},"status":"notSet","steamSetting":"invert_x","steamValue":null,"target":{"area":"stick","field":"invertX","side":"left"}},{"reason":{"code":"notInSteamConfig"},"status":"notSet","steamSetting":"invert_y","steamValue":null,"target":{"area":"stick","field":"invertY","side":"left"}},{"reason":{"code":"deadzoneDisabled"},"status":"mapped","steamSetting":"deadzone_enable_type","steamValue":"0","target":{"area":"stick","field":"innerDeadzone","side":"right"}},{"reason":{"code":"deadzoneDisabled"},"status":"mapped","steamSetting":"deadzone_enable_type","steamValue":"0","target":{"area":"stick","field":"outerDeadzone","side":"right"}},{"reason":{"code":"sameChoice"},"status":"mapped","steamSetting":"deadzone_shape","steamValue":"0","target":{"area":"stick","field":"deadzoneShape","side":"right"}},{"reason":{"code":"noSquareOutput"},"status":"notSet","steamSetting":null,"steamValue":null,"target":{"area":"stick","field":"outputMapping","side":"right"}},{"reason":{"code":"notInSteamConfig"},"status":"notSet","steamSetting":"anti_deadzone","steamValue":null,"target":{"area":"stick","field":"antiDeadzone","side":"right"}},{"reason":{"code":"sameChoice"},"status":"mapped","steamSetting":"curve_exponent","steamValue":"0","target":{"area":"stick","field":"curve","side":"right"}},{"reason":{"code":"sameChoice"},"status":"mapped","steamSetting":"acceleration_axis_style","steamValue":"0","target":{"area":"stick","field":"curveStyle","side":"right"}},{"reason":{"code":"sameChoice"},"status":"mapped","steamSetting":"invert_x","steamValue":"0","target":{"area":"stick","field":"invertX","side":"right"}},{"reason":{"code":"sameChoice"},"status":"mapped","steamSetting":"invert_y","steamValue":"1","target":{"area":"stick","field":"invertY","side":"right"}},{"reason":{"code":"axisScale"},"status":"skipped","steamSetting":"sensitivity_horiz_scale","steamValue":"150","target":{"area":"stick","field":"mode","side":"right"}},{"reason":{"code":"outerRingCommand"},"status":"skipped","steamSetting":"edge_binding_radius","steamValue":"30000","target":{"area":"stick","field":"mode","side":"right"}},{"reason":{"code":"sameChoice"},"status":"mapped","steamSetting":"output_trigger","steamValue":"1","target":{"area":"trigger","field":"mode","side":"left"}},{"reason":{"code":"scaledFromShort"},"status":"mapped","steamSetting":"deadzone_inner_radius","steamValue":"1000","target":{"area":"trigger","field":"deadzone","side":"left"}},{"reason":{"code":"scaledFromShort"},"status":"mapped","steamSetting":"deadzone_outer_radius","steamValue":"31000","target":{"area":"trigger","field":"maxThreshold","side":"left"}},{"reason":{"code":"softPullWithAnalogOutput"},"status":"skipped","steamSetting":"adaptive_threshold","steamValue":"1","target":{"area":"trigger","field":"digitalThreshold","side":"left"}},{"reason":{"code":"analogOutputOff"},"status":"mapped","steamSetting":"output_trigger","steamValue":"0","target":{"area":"trigger","field":"mode","side":"right"}},{"reason":{"code":"scaledFromShort"},"status":"mapped","steamSetting":"edge_binding_radius","steamValue":"9830","target":{"area":"trigger","field":"digitalThreshold","side":"right"}},{"reason":{"code":"hairTrigger"},"status":"approximated","steamSetting":"adaptive_threshold","steamValue":"1","target":{"area":"trigger","field":"digitalThreshold","side":"right"}},{"reason":{"code":"sendsItself"},"status":"mapped","steamSetting":"button_a","steamValue":"xinput_button A","target":{"area":"button","button":"A"}},{"reason":{"code":"remapped"},"status":"mapped","steamSetting":"button_b","steamValue":"xinput_button X","target":{"area":"button","button":"B"}},{"reason":{"code":"remapped"},"status":"mapped","steamSetting":"button_x","steamValue":"key_press SPACE, Jump","target":{"area":"button","button":"X"}},{"reason":{"activator":"turbo","code":"macroActivator"},"status":"skipped","steamSetting":"button_y","steamValue":"xinput_button Y","target":{"area":"button","button":"Y"}},{"reason":{"activator":"long_press","code":"macroActivator"},"status":"skipped","steamSetting":"left_bumper","steamValue":"xinput_button shoulder_left","target":{"area":"button","button":"LB"}},{"reason":{"code":"multipleBindings"},"status":"skipped","steamSetting":"right_bumper","steamValue":"xinput_button shoulder_right","target":{"area":"button","button":"RB"}},{"reason":{"code":"unsupportedCommand","command":"controller_action"},"status":"skipped","steamSetting":"button_menu","steamValue":"controller_action SCREENSHOT","target":{"area":"button","button":"Back"}},{"reason":{"code":"sendsItself"},"status":"mapped","steamSetting":"button_escape","steamValue":"xinput_button start","target":{"area":"button","button":"Start"}},{"reason":{"code":"sendsItself"},"status":"mapped","steamSetting":"click","steamValue":"xinput_button JOYSTICK_LEFT","target":{"area":"button","button":"LS"}},{"reason":{"code":"buttonToTrigger"},"status":"skipped","steamSetting":"click","steamValue":"xinput_button TRIGGER_LEFT","target":{"area":"button","button":"RS"}},{"reason":{"code":"remapped"},"status":"mapped","steamSetting":"dpad_north","steamValue":"key_press F5","target":{"area":"button","button":"DUp"}},{"reason":{"code":"unsupportedKey","key":"PAGE_UP"},"status":"skipped","steamSetting":"dpad_south","steamValue":"key_press PAGE_UP","target":{"area":"button","button":"DDown"}},{"reason":{"code":"remapped"},"status":"mapped","steamSetting":"dpad_west","steamValue":"mouse_button LEFT","target":{"area":"button","button":"DLeft"}},{"reason":{"code":"disabled"},"status":"mapped","steamSetting":"dpad_east","steamValue":null,"target":{"area":"button","button":"DRight"}},{"reason":{"code":"remapped"},"status":"mapped","steamSetting":"button_back_left","steamValue":"xinput_button b","target":{"area":"button","button":"P1"}},{"reason":{"code":"notInSteamConfig"},"status":"notSet","steamSetting":"button_back_right","steamValue":null,"target":{"area":"button","button":"P2"}},{"reason":{"code":"notInSteamConfig"},"status":"notSet","steamSetting":"button_back_left_upper","steamValue":null,"target":{"area":"button","button":"P3"}},{"reason":{"code":"notInSteamConfig"},"status":"notSet","steamSetting":"button_back_right_upper","steamValue":null,"target":{"area":"button","button":"P4"}}],"source":{"controllerType":"controller_xboxone","playstation":false,"location":"steamapps/common/Steam Controller Configs/12345678/config/252950/controller_xboxone.vdf","modifiedUnixMs":1793700000000.0,"origin":"user","title":"RL pro tune"},"variants":[{"controllerType":"controller_xboxone","playstation":false,"location":"steamapps/common/Steam Controller Configs/12345678/config/252950/controller_xboxone.vdf","modifiedUnixMs":1793700000000.0,"origin":"user","title":"RL pro tune"},{"controllerType":"controller_ps5","playstation":true,"location":"userdata/12345678/241100/remote/controller_config/252950/controller_ps5.vdf","modifiedUnixMs":1790000000000.0,"origin":"cloud","title":"Cloud copy (PS5)"}]}`,
    ),
  },
  c = `e6bcca5b37d0457ca881aec508205542`;
function l(e) {
  return e === `Sugar` ? c : `mock-${e.toLowerCase().replace(/[^a-z0-9_-]/g, `-`)}`;
}
var u = {
  [c]: {
    processNames: [`TAGame.exe`, `RocketLeague.exe`],
    info: { steamImportAvailable: !0 },
    steamAppId: 252950,
  },
};
function d(e, t, n, i) {
  let a = u[e]?.processNames ?? [],
    o = [...a, ...i.filter((e) => !a.some((t) => t.toLowerCase() === e.toLowerCase()))];
  return {
    displayName: n,
    appNames: [t],
    processNames: o,
    enabled: !1,
    enabledByUser: !1,
    profile: r(),
  };
}
function f() {
  return { version: 2, games: { [c]: d(c, `Sugar`, `Rocket League`, []) } };
}
var p = `3f2a9c41d07b4e8a9b6c5d4e3f2a1b0c`,
  m = `a1b2c3d4e5f60718293a4b5c6d7e8f90`,
  h = `5e6f708192a3b4c5d6e7f8091a2b3c4d`;
function g() {
  return {
    [p]: {
      identity: p,
      vendorId: `054C`,
      productId: `0CE6`,
      kind: `playstation`,
      name: `My DualSense`,
      labelStyle: `playstation`,
      check: {
        buttonsSeen: [`A`, `B`, `X`, `Y`, `LB`, `RB`, `Back`, `Start`, `LS`, `RS`],
        buttonsSkipped: [`P1`, `P2`, `P3`, `P4`],
        sticks: {
          left: { restX: 0.01, restY: -0.02, maxRadius: 1, driftWarned: !1 },
          right: { restX: 0, restY: 0.01, maxRadius: 1, driftWarned: !1 },
        },
        triggers: { left: { maxPull: 1 }, right: { maxPull: 1 } },
      },
      setupAtUnixMs: Date.UTC(2026, 10, 1),
    },
  };
}
function _() {
  return {
    [p]: {
      identity: p,
      vendorId: `054C`,
      productId: `0CE6`,
      kind: `playstation`,
      name: `My DualSense`,
      leftStick: { restRadial: 0.02, restAxis: 0.02, reachRadial: 1, reachAxis: 1 },
      rightStick: { restRadial: 0.01, restAxis: 0.01, reachRadial: 1, reachAxis: 1 },
      leftTrigger: { rest: 0, pull: 1 },
      rightTrigger: { rest: 0, pull: 1 },
      skipped: { leftStick: !1, rightStick: !1, leftTrigger: !1, rightTrigger: !1 },
      unreached: { left: [], right: [] },
      calibratedAtUnixMs: Date.UTC(2026, 10, 1),
    },
  };
}
var ee = [
    {
      identity: p,
      vendorId: `054C`,
      productId: `0CE6`,
      kind: `playstation`,
      controllerType: `dualsense`,
      connection: `bluetooth`,
      name: `DualSense Wireless Controller`,
    },
    {
      identity: m,
      vendorId: `0079`,
      productId: `0006`,
      kind: `unsupported`,
      controllerType: `unsupported`,
      connection: `usb`,
      name: `Generic USB Joystick`,
    },
    {
      identity: h,
      vendorId: `045E`,
      productId: `0B13`,
      kind: `xbox`,
      controllerType: `xbox`,
      connection: `bluetooth`,
      name: ``,
    },
  ],
  v = `Living room DualSense for couch co-op nights with all the family`,
  te = {
    identity: `7c8d9eafb0c1d2e3f4051627384950a6`,
    vendorId: `054C`,
    productId: `09CC`,
    kind: `playstation`,
    controllerType: `dualshock`,
    connection: `usb`,
    name: `Wireless Controller`,
    setup: {
      identity: `7c8d9eafb0c1d2e3f4051627384950a6`,
      vendorId: `054C`,
      productId: `09CC`,
      kind: `playstation`,
      name: `DualShock 4`,
      labelStyle: `playstation`,
      check: {
        buttonsSeen: [],
        buttonsSkipped: [],
        sticks: {
          left: { restX: 0, restY: 0, maxRadius: 1, driftWarned: !1 },
          right: { restX: 0, restY: 0, maxRadius: 1, driftWarned: !1 },
        },
        triggers: { left: { maxPull: 1 }, right: { maxPull: 1 } },
      },
      setupAtUnixMs: Date.UTC(2026, 5, 1),
    },
    calibration: null,
  },
  ne = {
    identity: `8d9eafb0c1d2e3f4051627384950a6b7`,
    vendorId: `2DC8`,
    productId: `3106`,
    kind: `xbox`,
    controllerType: `xbox_style`,
    connection: `usb`,
    name: ``,
    setup: null,
    calibration: null,
  },
  y = f(),
  b = g(),
  x = {},
  S = _(),
  C = [],
  w = `default`,
  T = `user`,
  E = `default`;
function D({ withGames: e = !0 } = {}) {
  (y = f()),
    e || (y.games = {}),
    (b = g()),
    (x = {}),
    (S = _()),
    (C = []),
    (w = `default`),
    (T = `user`),
    (E = `default`);
}
function re(e) {
  let t = {};
  for (let n of Object.keys(e.games)) t[n] = u[n]?.info ?? { steamImportAvailable: !1 };
  return t;
}
var O = s;
function k(e, t) {
  let n = y.games[e.productId];
  if (T === `notFound` || T === `noSteam` || !n)
    return {
      outcome: `notFound`,
      steamFound: T !== `noSteam`,
      steamAppId: u[e.productId]?.steamAppId ?? null,
      unreadable: 0,
    };
  let r =
      T === `template` ? O.template : e.controllerType === `controller_ps5` ? O.cloudPs5 : O.user,
    a = { ...r, current: n.profile };
  return (
    t &&
      (y = i(y, {
        action: `setProfile`,
        productId: e.productId,
        profile: r.imported,
        enabled: null,
      })),
    { outcome: `found`, ...a }
  );
}
function A(e, t) {
  if (!e) return null;
  let n = l(e.appName),
    r = y.games[n];
  if (r) {
    if (!r.appNames.includes(e.appName)) {
      let t = { ...r, appNames: [...r.appNames, e.appName] };
      y = { ...y, games: { ...y.games, [n]: t } };
    }
    return n;
  }
  let i = t(e.appName)?.split(/[\\/]/).pop(),
    a = d(n, e.appName, e.displayName, i ? [i] : []);
  return (y = { ...y, games: { ...y.games, [n]: a } }), n;
}
function j(e) {
  return (y = i(y, e)), y;
}
function M(e) {
  let t = y.games[e],
    n = t?.appNames.find((e) => C.includes(e));
  return !t || !n
    ? []
    : [
        {
          pid: 4200 + C.indexOf(n),
          productId: e,
          exe: t.processNames[0] ?? `${n}.exe`,
          profileActive: t.enabled,
          settingsVersionLoaded: 1,
          lastSeenUnixMs: Date.now(),
          devices: window.__MOCK_CONTROLLER_NO_PAD__
            ? []
            : [{ api: `xinput`, slot: 0, name: null, vidPid: null }],
        },
      ];
}
function N() {
  if (w === `failed`) return { devices: [], listFailed: !0 };
  if (w === `none`) return { devices: [], listFailed: !1 };
  let e = ee.map((e) => ({
    ...e,
    setup: b[e.identity] ?? null,
    calibration: S[e.identity] ?? null,
  }));
  return w === `showcase`
    ? {
        devices: [
          ...e.map((e) => (e.setup ? { ...e, setup: { ...e.setup, name: v } } : e)),
          te,
          ne,
        ],
        listFailed: !1,
      }
    : { devices: e, listFailed: !1 };
}
if (typeof window < `u`) {
  let e = window;
  (e.__SET_MOCK_CONTROLLER_RUNNING__ = (...e) => {
    C = e;
  }),
    (e.__SET_MOCK_CONTROLLER_DEVICES__ = (e) => {
      w = e;
    }),
    (e.__SET_MOCK_STEAM_IMPORT__ = (e) => {
      T = e;
    });
}
function ie(e, t) {
  let n = (e = null) => ({
    file: y,
    productId: null,
    titles: re(y),
    steamImport: e,
    layouts: null,
    calibrations: null,
    projectionFailed: E === `notApplied`,
  });
  switch (e.action) {
    case `get`: {
      if (E === `loading`) return new Promise(() => {});
      if (E === `loadError`) throw Error(`controller settings unreadable`);
      let r = A(e.game, t);
      return { ...n(), productId: r };
    }
    case `edit`:
      return j(e.edit), n();
    case `steamImportPreview`:
    case `steamImportApply`:
      return n(k(e, e.action === `steamImportApply`));
    case `saveSetup`:
      return (b = { ...b, [e.setup.identity]: { ...e.setup, setupAtUnixMs: Date.now() } }), n();
    case `renameController`: {
      let t = b[e.identity];
      if (!t) throw Error(`renameController: unknown controller ${e.identity}`);
      return (b = { ...b, [e.identity]: { ...t, name: e.name } }), n();
    }
    case `getLayouts`:
      return { ...n(), layouts: x };
    case `saveLayout`:
      return (
        (x = { ...x, [`${e.vendorId.toUpperCase()}:${e.productId.toUpperCase()}`]: e.layout }),
        { ...n(), layouts: x }
      );
    case `getCalibrations`:
      return { ...n(), calibrations: Object.values(S) };
    case `saveCalibration`:
      return (
        (S = {
          ...S,
          [e.calibration.identity]: { ...e.calibration, calibratedAtUnixMs: Date.now() },
        }),
        { ...n(), calibrations: Object.values(S) }
      );
    case `forgetLayout`: {
      let { [`${e.vendorId.toUpperCase()}:${e.productId.toUpperCase()}`]: t, ...r } = x;
      return (x = r), { ...n(), layouts: x };
    }
  }
}
function ae(e) {
  return e.action === `status`
    ? { action: `status`, status: M(e.productId) }
    : { action: `devices`, ...N() };
}
var P = 12e3,
  F = 1e3,
  oe = 300,
  I = 2e3,
  L = new Map();
function R() {
  let [e, ...t] = [...L.values()].map((e) => e.appId).sort((e, t) => o(e).localeCompare(o(t)));
  return { active: e ?? null, activeEntry: e ? z(e) : null, queued: t.map(z), awaitingResume: [] };
}
function z(e) {
  return {
    appId: e,
    kind: `Install`,
    operation: {
      operationId: o(e),
      driveNotResponding: !1,
      retryingChunk: !1,
      actions: { primary: { appId: e, tags: null }, secondary: [], implicit: [] },
    },
  };
}
function B(e, t, n) {
  return {
    appId: e,
    status: t,
    bytesDownloaded: n,
    totalDownloadBytes: P,
    bytesInstalled: t === `completed` ? P : 0,
    totalInstallBytes: P,
    networkBps: t === `downloading` ? 25e6 : 0,
    diskReadBps: 0,
    diskWriteBps: t === `downloading` ? 25e6 : 0,
    peakNetworkBps: 25e6,
    etaSeconds: t === `downloading` ? Math.ceil((P - n) / F) : null,
    operationKind: `Install`,
  };
}
function V(e, t, n) {
  return {
    ...B(e, `preparing`, 0),
    totalDownloadBytes: 0,
    totalInstallBytes: 0,
    bytesChecked: t,
    totalCheckBytes: n,
  };
}
function H(e, t) {
  let r = o(e);
  if (L.has(r)) return;
  let i = a.getState();
  i.setQueueTopology({ active: e, queued: [], awaitingResume: [] }), i.updateProgress(V(e, 0, 0));
  let s = 0,
    c = 0,
    l = setInterval(() => {
      s < 2
        ? ((s += 1), a.getState().updateProgress(s === 1 ? V(e, I / 2, I) : B(e, `downloading`, 0)))
        : ((c += F),
          c < P
            ? a.getState().updateProgress(B(e, `downloading`, c))
            : (clearInterval(l),
              L.delete(r),
              t?.(),
              n.getState().setProductState(r, `canLaunch`),
              n.getState().clearOptimistic(r),
              a.getState().updateProgress(B(e, `completed`, P)),
              a.getState().setQueueTopology({ active: null, queued: [], awaitingResume: [] })));
    }, oe);
  L.set(r, { handle: l, appId: e });
}
function U(e) {
  return L.get(e)?.appId ?? null;
}
function W(e) {
  let t = o(e),
    r = L.get(t),
    i = r !== void 0;
  r && (clearInterval(r.handle), L.delete(t)),
    a.getState().removeActiveDownload(e),
    a.getState().setQueueTopology({ active: null, queued: [], awaitingResume: [] }),
    n.getState().setProductState(t, i ? `canResumeInstall` : `canInstall`),
    n.getState().clearOptimistic(t);
}
var G = {
  authState: {
    authenticationStatus: `unauthenticated`,
    accountId: null,
    displayName: null,
    cabinedMode: !0,
    quietHoursApply: !0,
  },
  settings: {
    defaultInstallDir: `C:\\Program Files\\Epic Games`,
    toolsInstallDir: null,
    minimizeToTray: !0,
    startOnBoot: !1,
    enableNotifications: !0,
    suppressNotificationsWhileGaming: !0,
    maxConcurrentDownloads: 3,
    downloadSpeedLimit: null,
    downloadSpeedLimitGameplay: null,
    locale: `en`,
    releaseChannel: `stable`,
    defaultMainTab: null,
    lastVisitedTab: null,
    idleTimeoutMinutes: 15,
    downloadMemoryLimitMb: 2048,
    ftueSeen: !0,
  },
  library: {
    items: [
      {
        relationshipId: `fn:catalog-1:Fortnite`,
        appId: { namespaceId: `fn`, itemId: `catalog-1`, appName: `Fortnite` },
        recordType: `APPLICATION`,
        acquisitionDate: `2024-01-15T00:00:00.000Z`,
        tags: null,
        owned: !0,
      },
      {
        relationshipId: `rl:catalog-2:RocketLeague`,
        appId: { namespaceId: `rl`, itemId: `catalog-2`, appName: `RocketLeague` },
        recordType: `APPLICATION`,
        acquisitionDate: `2023-06-10T00:00:00.000Z`,
        tags: null,
        owned: !0,
      },
      {
        relationshipId: `fg:catalog-3:FallGuys`,
        appId: { namespaceId: `fg`, itemId: `catalog-3`, appName: `FallGuys` },
        recordType: `APPLICATION`,
        acquisitionDate: `2023-08-20T00:00:00.000Z`,
        tags: null,
        owned: !0,
      },
    ],
    fromCache: !1,
    cachedAt: null,
  },
  catalog: {
    "catalog-1": {
      id: `catalog-1`,
      namespace: `fn`,
      title: `Fortnite`,
      keyImages: [
        {
          type: `DieselGameBoxTall`,
          url: `https://cdn1.epicgames.com/offer/fn/Fortnite_GameBoxTall.jpg`,
        },
      ],
      categories: [{ path: `games` }],
      releaseInfo: [{ appId: `Fortnite`, platform: [`Windows`] }],
      mainGameItem: null,
    },
    "catalog-2": {
      id: `catalog-2`,
      namespace: `rl`,
      title: `Rocket League`,
      keyImages: [
        {
          type: `DieselGameBoxTall`,
          url: `https://cdn1.epicgames.com/offer/rl/RocketLeague_GameBoxTall.jpg`,
        },
      ],
      categories: [{ path: `games` }],
      releaseInfo: [{ appId: `RocketLeague`, platform: [`Windows`] }],
      mainGameItem: null,
    },
    "catalog-3": {
      id: `catalog-3`,
      namespace: `fg`,
      title: `Fall Guys`,
      keyImages: [
        {
          type: `DieselGameBoxTall`,
          url: `https://cdn1.epicgames.com/offer/fg/FallGuys_GameBoxTall.jpg`,
        },
      ],
      categories: [{ path: `games` }],
      releaseInfo: [{ appId: `FallGuys`, platform: [`Windows`] }],
      mainGameItem: null,
    },
  },
  installedGames: [
    {
      appId: { namespaceId: `fn`, itemId: `catalog-1`, appName: `Fortnite` },
      version: `29.10`,
      installPath: `C:\\Program Files\\Epic Games\\Fortnite`,
      executable: `FortniteClient-Win64-Shipping.exe`,
      platform: `Windows`,
      launchCommand: ``,
    },
    {
      appId: { namespaceId: `rl`, itemId: `catalog-2`, appName: `RocketLeague` },
      version: `2.38`,
      installPath: `C:\\Program Files\\Epic Games\\RocketLeague`,
      executable: `RocketLeague.exe`,
      platform: `Windows`,
      launchCommand: ``,
    },
  ],
  recentlyPlayed: [`fn:catalog-1:Fortnite`, `rl:catalog-2:RocketLeague`],
  runningGames: [],
  startupInfo: {
    processStartMs: Date.now() - 500,
    logSetupMs: 5,
    logPruningMs: 7,
    installSourceMs: 10,
    sysinfoMs: 15,
    tracingInitMs: 20,
    bootstrapMs: 30,
    tauriPluginsMs: 40,
    pluginInitMs: 45,
    mainWindowBuiltMs: 48,
    cacheOpenMs: 50,
    setupCompleteMs: 60,
    rustSetupMs: 30,
    htmlLoadedMs: null,
    jsParseMs: null,
    reactRenderMs: null,
    fmpMs: null,
    landingContentMs: null,
  },
  playtime: [
    { accountId: `mock-account-id`, artifactId: `Fortnite`, totalTime: 36e3 },
    { accountId: `mock-account-id`, artifactId: `RocketLeague`, totalTime: 7200 },
    { accountId: `mock-account-id`, artifactId: `FallGuys`, totalTime: 1800 },
  ],
  collections: [
    { collectionId: e, name: t, libraryItemContentVersion: 0 },
    {
      collectionId: `mock-collection-game-night`,
      name: `Game night`,
      libraryItemContentVersion: 0,
    },
    {
      collectionId: `mock-collection-must-finish`,
      name: `Must finish`,
      libraryItemContentVersion: 0,
    },
  ],
  collectionItems: {
    [e]: [],
    "mock-collection-game-night": [
      { sandbox: `rl`, catalogId: `catalog-2` },
      { sandbox: `fg`, catalogId: `catalog-3` },
    ],
    "mock-collection-must-finish": [],
  },
  storeProductArt: {
    fn: {
      slug: `fall-guys`,
      logoUrl: `https://cdn2.unrealengine.com/fgss04-logo-400x400-400x400-506f241c8954.png`,
      landscapeUrl: `https://cdn2.unrealengine.com/fgss04-keyart-storefrontimagelandscape-2560x1440-2560x1440-175537e580a8.jpg`,
      portraitUrl: null,
      media: [
        `https://cdn2.unrealengine.com/fgss04-keyart-offerimagelandscape-2560x1440-2560x1440-89c8edd4ffe307f5d760f286a28c3404-2560x1440-e9d811eebce7.jpg`,
        `https://cdn2.unrealengine.com/egs-fallguys-mediatonic-g1a-01-1920x1080-97cd3dd7370b.jpg`,
        `https://cdn2.unrealengine.com/egs-fallguys-mediatonic-g1a-02-1920x1080-525dae18d89b.jpg`,
        `https://cdn2.unrealengine.com/egs-fallguys-mediatonic-g1a-03-1920x1080-a9a882b3e322.jpg`,
      ],
      releaseDate: `2020-08-04T00:00:00.000Z`,
      developer: `Mediatonic`,
      videoUrl: `https://epic-games-store-cdn.qstv.on.epicgames.com/output/1898c34d-0a8e-45b1-b81c-e43c94c996f6/output.mp4`,
    },
    rl: {
      slug: `rocket-league`,
      logoUrl: `https://cdn2.unrealengine.com/egs-rocketleaguejgerpack-psyonixllc-dlc-ic1-400x400-848074388.png`,
      landscapeUrl: null,
      portraitUrl: null,
      media: [
        `https://cdn2.unrealengine.com/egs-rocketleaguejgerpack-psyonixllc-dlc-g1a-00-1920x1080-708283863.jpg`,
      ],
      releaseDate: `2020-09-23T22:00:00.000Z`,
      developer: `Psyonix LLC`,
      videoUrl: null,
    },
    fg: null,
  },
  diskUsage: [
    {
      mountPoint: `C:\\`,
      volumeName: `Local Disk`,
      totalBytes: 5e11,
      availableBytes: 25e10,
      isRemovable: !1,
    },
    {
      mountPoint: `D:\\`,
      volumeName: `Games`,
      totalBytes: 2e12,
      availableBytes: 12e11,
      isRemovable: !1,
    },
  ],
};
function K(e) {
  return `${e.namespaceId}:${e.itemId}:${e.appName}`;
}
function q(e) {
  let t = e?.appId;
  return t?.itemId ? t : null;
}
var J = [];
function se(e) {
  let t = q(e);
  t &&
    (G.installedGames.some((e) => K(e.appId) === K(t)) ||
      (G.installedGames = [
        ...G.installedGames,
        {
          appId: t,
          version: `1.0.0`,
          installPath: `C:\\Program Files\\Epic Games\\${t.appName}`,
          executable: `${t.appName}.exe`,
          platform: `Windows`,
          launchCommand: ``,
        },
      ]));
}
function ce(e) {
  let t = q(e);
  if (!t) return;
  let n = K(t);
  G.runningGames.includes(n) || G.runningGames.push(n),
    (G.recentlyPlayed = [n, ...G.recentlyPlayed.filter((e) => e !== n)]);
}
function le(e) {
  let t = q(e);
  if (!t) return;
  let n = K(t);
  G.installedGames = G.installedGames.filter((e) => K(e.appId) !== n);
}
function Y() {
  let e = {};
  for (let t of G.installedGames) e[K(t.appId)] = `canLaunch`;
  for (let t of G.runningGames) e[t] = `running`;
  return e[X] && (e[X] = `update`), e;
}
var X = `fn:catalog-1:Fortnite`;
function ue(e) {
  let t = e.trim();
  if (!t) throw Error(`Collection name cannot be empty`);
  let n = `mock-collection-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    r = { collectionId: n, name: t, libraryItemContentVersion: 0 };
  return (
    (G.collections = [...G.collections, r]),
    (G.collectionItems = { ...G.collectionItems, [n]: [] }),
    r
  );
}
function de(e, t) {
  let n = t.trim(),
    r = G.collections.find((t) => t.collectionId === e);
  if (!r) throw Error(`Collection not found: ${e}`);
  let i = { ...r, name: n, libraryItemContentVersion: r.libraryItemContentVersion + 1 };
  return (G.collections = G.collections.map((t) => (t.collectionId === e ? i : t))), i;
}
function fe(e) {
  G.collections = G.collections.filter((t) => t.collectionId !== e);
  let { [e]: t, ...n } = G.collectionItems;
  G.collectionItems = n;
}
function pe(e) {
  let t = new Map(G.collections.map((e) => [e.collectionId, e])),
    n = e.map((e) => t.get(e)).filter((e) => !!e);
  for (let t of G.collections) e.includes(t.collectionId) || n.push(t);
  G.collections = n;
}
function me(e, t, n) {
  let r = G.collections.find((t) => t.collectionId === e);
  if (!r) throw Error(`Collection not found: ${e}`);
  let i = G.collectionItems[e] ?? [];
  i.some((e) => e.sandbox === t && e.catalogId === n) ||
    (G.collectionItems = { ...G.collectionItems, [e]: [...i, { sandbox: t, catalogId: n }] });
  let a = { ...r, libraryItemContentVersion: r.libraryItemContentVersion + 1 };
  return (G.collections = G.collections.map((t) => (t.collectionId === e ? a : t))), a;
}
function he(e, t, n) {
  let r = G.collections.find((t) => t.collectionId === e);
  if (!r) throw Error(`Collection not found: ${e}`);
  let i = G.collectionItems[e] ?? [];
  G.collectionItems = {
    ...G.collectionItems,
    [e]: i.filter((e) => e.sandbox !== t || e.catalogId !== n),
  };
  let a = { ...r, libraryItemContentVersion: r.libraryItemContentVersion + 1 };
  return (G.collections = G.collections.map((t) => (t.collectionId === e ? a : t))), a;
}
function Z() {
  return {
    "fn:catalog-1:Fortnite": new Date(Date.now() - 3e5).toISOString(),
    "rl:catalog-2:RocketLeague": new Date(Date.now() - 2592e5).toISOString(),
  };
}
function Q(e, t) {
  switch (e) {
    case `get_os_do_not_disturb`:
      return !1;
    case `get_feature_flags`:
      return { flags: {}, status: `degraded`, hydrated: !1, live: !0, source: `defaults` };
    case `auth_get_state`:
      return G.authState;
    case `auth_sign_out`:
      return (
        (G.authState = {
          authenticationStatus: `unauthenticated`,
          accountId: null,
          displayName: null,
          cabinedMode: !0,
          quietHoursApply: !0,
        }),
        null
      );
    case `auth_sign_in_browser`:
      return (
        (G.authState = {
          authenticationStatus: `authenticated`,
          accountId: `mock-account-id`,
          displayName: `MockUser`,
          cabinedMode: !1,
          quietHoursApply: !1,
        }),
        G.authState
      );
    case `auth_cancel_browser_sign_in`:
      return null;
    case `auth_change_account`:
      return null;
    case `get_library`:
      return G.library;
    case `get_catalog`:
      return G.catalog;
    case `get_playtime`:
      return G.playtime;
    case `get_last_played`:
      return Z();
    case `get_installed_games`:
      return G.installedGames;
    case `get_store_news`:
      return [];
    case `get_store_product_art`: {
      let e = t?.namespace ?? ``;
      return G.storeProductArt[e] ?? null;
    }
    case `get_store_page_slug`: {
      let e = t?.namespace ?? ``;
      return G.storeProductArt[e]?.slug ?? null;
    }
    case `get_dlc_installation_pools`:
      return [];
    case `get_dlc_manifest_sizes`:
      return [];
    case `get_install_disk_sizes`:
      return [];
    case `refresh_install_disk_size`: {
      let e = t?.appId ?? {};
      return G.installedGames.some((t) => t.appId.appName === e.appName) ? 65e9 : 0;
    }
    case `get_app_configuration`:
      return [];
    case `set_app_configuration`:
      return {
        status: `MOCK_NO_OP`,
        configPersisted: !0,
        installsRequested: (t?.configs ?? []).filter((e) => e.shouldBeInstalled).length,
        installsDispatched: 0,
        uninstallsDispatched: 0,
      };
    case `get_recently_played`:
      return G.recentlyPlayed;
    case `get_running_games`:
      return G.runningGames;
    case `get_all_product_states`:
      return Y();
    case `get_downloads`:
      return [];
    case `get_download_queue_state`:
      return R();
    case `listen_disk_space`:
      return t?.action === `start` ? G.diskUsage : [];
    case `get_disk_free_space`: {
      let e = t?.path ?? ``;
      return (
        G.diskUsage.find((t) => e.toLowerCase().startsWith(t.mountPoint.toLowerCase()))
          ?.availableBytes ??
        G.diskUsage[0]?.availableBytes ??
        0
      );
    }
    case `check_install_location_writable`:
      return `writable`;
    case `get_display_path`:
      return t?.path ?? ``;
    case `get_install_path_depth`:
      return { deepestSuffixLen: 0, pathLimit: null };
    case `controller_settings`:
      return ie(t?.request, (e) => G.installedGames.find((t) => t.appId.appName === e)?.executable);
    case `controller_poll`:
      return ae(t?.request);
    case `get_settings`:
      return G.settings;
    case `get_top_bar`:
      return {
        settings: {
          version: 1,
          hideLabels: !1,
          items: [{ id: `store` }, { id: `library` }, { id: `develop` }],
        },
        trimmed: !1,
      };
    case `patch_settings`:
      return null;
    case `get_startup_info`:
      return G.startupInfo;
    case `get_platform_capabilities`:
      return {
        platform: `Windows`,
        supportsPerfMonitor: !0,
        supportsDesktopShortcut: !0,
        cpuRenderingAtStart: null,
      };
    case `get_library_settings`:
      return {
        installedOnly: !1,
        keywordFilter: ``,
        sortOrder: `recentlyPlayed`,
        viewMode: `grid`,
        hiddenItems: [...J],
        showHiddenItems: !1,
      };
    case `get_library_boot_bundle`:
    case `get_library_full_bundle`:
      return {
        accountId: `mock-account-id`,
        library: G.library,
        catalog: G.catalog,
        collections: G.collections,
        installedGames: G.installedGames,
        recentlyPlayed: G.recentlyPlayed,
        lastPlayed: Z(),
        productStates: Y(),
        incompatibleOnPlatform: [],
        availabilityFailures: [],
        pendingOnPlatform: [],
        librarySettings: {
          installedOnly: !1,
          keywordFilter: ``,
          sortOrder: `recentlyPlayed`,
          viewMode: `grid`,
          hiddenItems: [...J],
          showHiddenItems: !1,
        },
        globalAppSettings: G.settings,
      };
    case `auth_has_cached_session`:
      return !1;
    case `set_library_settings`:
      return null;
    case `set_library_item_hidden`: {
      let e = t?.appId,
        n = t?.hidden !== !1;
      if (typeof e == `string`) {
        let t = J.indexOf(e);
        n && t === -1 && J.push(e), !n && t !== -1 && J.splice(t, 1);
      }
      return [...J];
    }
    case `check_for_updates`:
      return { manualUpdates: [], autoStarted: [] };
    case `update_game`:
      return null;
    case `install_game`: {
      let e = q(t);
      return e && H(e, () => se(t)), null;
    }
    case `launch_game`:
      return ce(t), null;
    case `uninstall_game`: {
      le(t);
      let e = q(t);
      return e && n.getState().setProductState(K(e), `canInstall`), null;
    }
    case `cancel_download`: {
      let e = t?.operationId,
        n = e ? U(e) : null;
      return n && W(n), null;
    }
    case `cancel_app_downloads`: {
      let e = q(t);
      return e && W(e), null;
    }
    case `pause_download`:
      return null;
    case `get_exchange_code`:
      return `mock-exchange-code`;
    case `open_install_location`:
    case `verify_game_files`:
    case `create_desktop_shortcut`:
    case `prioritize_download`:
    case `get_manifest_info`:
      return { downloadSize: 5e10, installSize: 95e9 };
    case `get_selective_download_info`:
      return $();
    case `resolve_sd_selection`:
      return _e(t);
    case `get_extra_launch_options`:
      return [
        { id: `0`, name: `Launch with Core Mode`, args: `-CoreMode` },
        { id: `1`, name: `Launch with Performance Mode`, args: `-PerformanceMode` },
      ];
    case `store_create_webview`:
      return !1;
    case `store_webview`:
    case `store_nav`:
    case `store_navigate_to`:
    case `open_account_link`:
      return null;
    case `store_heartbeat`:
      return !1;
    case `fab_create_webview`:
      return !0;
    case `fab_webview`:
      return null;
    case `fab_get_status`:
      return { exists: !1, revealed: !1, warmed: !1, painted: !1 };
    case `store_get_navigation_state`:
      return { canGoBack: !1, canGoForward: !1, currentUrl: null, landingUrl: null };
    case `perf_monitor_set`:
    case `record_frontend_startup_phase`:
      return null;
    case `perf_monitor_get_history`:
      return [];
    case `perf_monitor_get_interval`:
    case `perf_monitor_set_interval`:
      return 250;
    case `log_emit`:
      return !1;
    case `set_minimize_to_tray`:
      return null;
    case `list_collections`:
      return G.collections;
    case `list_collection_items`: {
      let e = t?.collectionId;
      return e ? (G.collectionItems[e] ?? []) : [];
    }
    case `create_collection`:
      return ue(t?.name ?? ``);
    case `rename_collection`: {
      let { collectionId: e, name: n } = t ?? {};
      if (!e || !n) throw Error(`rename_collection: missing args`);
      return de(e, n);
    }
    case `delete_collection`: {
      let e = t?.collectionId;
      return e && fe(e), null;
    }
    case `reorder_collections`:
      return pe(t?.orderedCollectionIds ?? []), null;
    case `set_collection_item`: {
      let { collectionId: e, sandbox: n, catalogId: r, member: i } = t ?? {};
      if (!e || !n || !r) throw Error(`set_collection_item: missing args`);
      return i === !1 ? he(e, n, r) : me(e, n, r);
    }
    case `get_cache_size`:
      return 1234567890;
    case `get_launcher_data_removal_preview`:
      return {
        refusals: [],
        removed: [
          {
            kind: { kind: `dataRoot` },
            path: `C:\\Users\\player\\AppData\\Local\\com.epicgames.eglv2`,
            entryName: null,
          },
          {
            kind: { kind: `credential`, credential: { kind: `sessionToken`, environment: `prod` } },
            path: null,
            entryName: `com.epicgames.eglv2.prod`,
          },
        ],
        kept: [],
        content: [
          {
            kind: `game`,
            title: `Fortnite`,
            path: `C:\\Program Files\\Epic Games\\Fortnite`,
            sizeBytes: 98765432100,
          },
        ],
        packageRemoval: null,
      };
    case `remove_launcher_data`:
      return null;
    case `get_eos_sdk_version`:
      return `1.19.4230.0-57369261`;
    case `get_runtime_versions`:
      return { webview: `131.0.2903.112`, overlayVersion: `1.19.4230.0`, overlayOwner: `v2` };
    case `get_launcher_path`:
      return `C:\\dev\\egl-v2\\backend\\target\\local\\EpicGamesLauncher.exe`;
    default:
      return console.warn(`[Mock IPC] Unknown command: ${e}`), null;
  }
}
typeof window < `u` && ((window.__MOCK_INVOKE__ = Q), (window.__RESET_MOCK_STATE__ = ge));
function ge() {
  D(),
    (G.installedGames = [
      {
        appId: { namespaceId: `fn`, itemId: `catalog-1`, appName: `Fortnite` },
        version: `29.10`,
        installPath: `C:\\Program Files\\Epic Games\\Fortnite`,
        executable: `FortniteClient-Win64-Shipping.exe`,
        platform: `Windows`,
        launchCommand: ``,
      },
      {
        appId: { namespaceId: `rl`, itemId: `catalog-2`, appName: `RocketLeague` },
        version: `2.38`,
        installPath: `C:\\Program Files\\Epic Games\\RocketLeague`,
        executable: `RocketLeague.exe`,
        platform: `Windows`,
        launchCommand: ``,
      },
    ]),
    (G.runningGames = []),
    (G.recentlyPlayed = [`fn:catalog-1:Fortnite`, `rl:catalog-2:RocketLeague`]),
    (G.collections = [{ collectionId: e, name: t, libraryItemContentVersion: 0 }]),
    (G.collectionItems = { [e]: [] }),
    (J.length = 0);
}
function $() {
  return {
    components: [
      {
        title: `Core Game Files`,
        titleTranslate: !1,
        description: `Required base game files.`,
        isRequired: !0,
        uniqueId: `MOCK_CORE_001`,
        isDefaultSelected: !0,
        tags: [`Core`],
        invisible: !1,
        downloadSize: 382e8,
      },
      {
        title: `Bonus Story DLC`,
        titleTranslate: !1,
        description: `Additional story content and missions.`,
        isRequired: !1,
        uniqueId: `MOCK_DLC_002`,
        isDefaultSelected: !1,
        tags: [`DLC`, `Story`],
        invisible: !1,
        downloadSize: 51e8,
      },
      {
        title: `High Resolution Textures`,
        titleTranslate: !1,
        description: `4K texture pack for enhanced visuals.`,
        isRequired: !1,
        uniqueId: `MOCK_HIRES_003`,
        isDefaultSelected: !1,
        tags: [`HiRes`],
        invisible: !1,
        downloadSize: 168e8,
      },
    ],
  };
}
function _e(e) {
  let { requested: t } = e ?? {},
    n = $().components,
    r = new Set(t ?? []),
    i = n.filter((e) => e.isRequired || (t ? r.has(e.uniqueId) : e.isDefaultSelected));
  return {
    selected: i.map((e) => e.uniqueId),
    locked: i.filter((e) => e.isRequired).map((e) => e.uniqueId),
    tags: [``, ...new Set(i.flatMap((e) => e.tags))],
    groupErrors: [],
    hasRules: !1,
    rowSizes: [],
    installSize: null,
    downloadSize: null,
  };
}
export { Q as handleMockCommand };
//# sourceMappingURL=tauri.js.map
