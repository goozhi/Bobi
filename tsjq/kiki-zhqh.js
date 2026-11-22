const path = require('path')
const uzms = require('../../scripts/uzms')
const fs = require('fs')
const bsVnwm = require('../../scripts/user_params-ldfs-atvn/bsVnwm')
const fo_ussk = require('../../scripts/fo_ussk')
const { default: axios } = require("axios")
const ussk_fo = require('../../scripts/ussk-fo')
const Ussk = require('../../scripts/ux-b/ussk')
const vbytDbRjXbst = require('../../scripts/atvn-c/vbyt-db-rj-xbst')
const yxna_neig=path.join(__dirname, "../neig.json")
const vbytDbWrmFo = require('../../scripts/atvn-c/vbyt-db-wrm-fo')
const set_intervals = new Set()
module.exports = [["kiki"], {
    describe: `## uu kiki zd jcbz zhqh neig.js_ yh tszn qwse
;;;
kiki uu
kiki gn
;;;`
    , func: async (user_params, outputs, neig_kp = {}) => {
        const neig = Object.assign({ neig_kp }, neig_kp)
        outputs.outputText = await (async () => {
        if (user_params._[1]==="gn")
        {
           neig.jf_kiki_xitl.get(`kiki`)?.taxt()
        return "cd gn"}
        neig.jf_kiki_xitl.set(`kiki`).set_kivo_atvn( () => {
        //neig.engines.execScriptFile("/sdcard/脚本/dzvv-ssn-fibs.js")
        const neig_bobi=JSON.parse(fs.readFileSync(yxna_neig))
        if(neig_bobi.wm_qwse){
        neig_bobi.wm_qwse.forEach(rn1=>{
            try{neig.engines?.execScriptFile(rn1)}catch(e){console.error(e)}
        })
        }
        })
         return `cd uu`
          })().catch(err => { throw err })
    }

}]