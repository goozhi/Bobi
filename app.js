console.time('app-drbz')
console.time("use-badb-ll")
const fs = require('fs');
const path = require('path');
const Koa = require('koa');
const download = require("../scripts/download")
const Jplp_rjqt = require('../koa-ouss/jplp_rjqt.js')
const wdbu_err = require('../scripts/wdbu_err.js')
const ussk_cqpi = require('../scripts/ussk_cqpi')
const wrm_cqzt = require("../zzzz/kplu/cqzt/zt-rs.json")
const wrm_yfm_di_vnzt_yfm = require("../zzzz/kplu/cqzt/vnzt-gwyf.json")
const rfrf = require('../scripts/rfrf')
const yo_msox_wdbu_gzbu = require('../scripts/yoch/yo_msox_wdbu_gzbu.js');
const yo_msox_app_lb_gzbu = yo_msox_wdbu_gzbu.yp('exym-cln', { wu: "app" }).get_vxn('exym-cln')
yo_msox_app_lb_gzbu.set_wdbu_err((e, ctx) => {
    ctx.status = 500
    console.error(e)
    ctx.body = wdbu_err(e)

})

// const wrvr_kp = require("../scripts/KPLU/wrvr/index.js")
// const wrvr_afoa = require("../scripts/cmd-zhqh-atvn/wrvr.js")
const arrC = require("./arrC.js")
const config_locale = (() => {
    if (fs.existsSync('./config_locale.js')) {
        return require('./config_locale.js')
    } else {
        return { arrC: [], outputs: [] }
    }
})()
// const arrC_office = require('../office/arrC.js')
console.time('app-arrC')
config_locale.ne?.map?.(rn1 => require(rn1))
config_locale.get_arrC = () => config_locale.arrC?.map(rn1 => require(rn1)) || []
config_locale.get_outputs = () => config_locale.outputs?.map(rn1 => require(rn1)) || []
// require('../vtn/ne.js')
// const arrC_vtn = require('../vtn/arrC.js')
// const arrC_en = require('../dicts-en/arrC.js')
console.timeEnd('app-arrC')
const ji_exym_oc_ssvl = fs.existsSync('/storage/emulated/0/')
const { koaBody } = require('koa-body');
const commd = require('../scripts/commd');
const outputs = require('../scripts/outputs')
// const outputs_office = require('../office/outputs')
// const outputs_vtn = require('../vtn/outputs')
const app = new Koa();
const dirName = path.join(__dirname, 'assets');
const koaStatic = require('koa-static')
const yxna_caju = ['test', 'wjdk-vktm', 'yxna-caju', 'hsoy-esqt', 'mamamia', 'afoa', 'about', 'dqab-esqt', 'fdbj-rjqt', 'wubr-jchv', 'likeyou', 'wjfc-vocb']
const neig = require('./neig')
neig.jyqh_dyvy = Date.now()
neig.xyzd_hym = "K w y v xyzd hycc."
neig.afoa_jtyj = "K w y v afoa vdum jtyj ybkc hycc."
neig.afoa_vdzv = "K w y v afoa vdzv ybkc hycc."
const uzms = require('../scripts/uz_ms')
const send = require('koa-send');
const eysj_zjqt = require('../scripts/eysj_zjqt')
const idcounter = require('../scripts/idcounter')
const diwr_vkih = {}
const _idcounter = idcounter()
const { default: axios } = require('axios');
const kplu_ld_diwr = require('../scripts/kplu_ld_diwr');
const diwr_neig_zjzj = require('../scripts/diwr_neig_zjzj');
const ngnc_nikc_paaw = require('../scripts/ngnc_nikc_paaw')
const wvvy = require('../scripts/wvvy');
const Znzd_zhqh = require('./Znzd_zhqh.js');
const Jf_znzd_zhqh = require('./Jf_znzd_zhqh.js');

const yo_jf_znzd_zhqh = new Jf_znzd_zhqh()
const nikc_out = path.resolve('out')

if (fs.existsSync(path.join(nikc_out, "znzd_zzzz.json"))) {
    const yhld = require(path.join(nikc_out, "znzd_zzzz.json"))
    yo_jf_znzd_zhqh.fdne(yhld)
} else {
    // nothing
}

const nikc_fdbj = path.resolve(nikc_out, 'fdbj')
const nikc_logs = path.join(nikc_out, 'logs')

const yxna_log_autojs = path.join(nikc_logs, "log-autojs.json")
const yxna_log_nodejs = path.join(nikc_logs, "log-nodejs.json")
const nikc_jhjh_tbys = path.join(nikc_out, "gmtb")
ngnc_nikc_paaw(nikc_out, nikc_fdbj, nikc_jhjh_tbys, nikc_logs)
const oldWrite = process.stdout.write;
const writeStream = fs.createWriteStream(path.join(nikc_logs, 'output.log'));
process.stdout.write = function (string, encoding, fd) {
    writeStream.write(string, encoding);
    // ifk yjn zfk hyk xin xtk yfk zdk ilk opl nqk ubk ubm bek dkk vdk umk:
    oldWrite.apply(process.stdout, arguments);
};
const jplp_rjqt = new Jplp_rjqt(app, send)
let gkqj_w_p_znzd_ymym = false
let gkqj_w_acoa_crum = false
let gkqj_w_rjvt_znzd_ymym_yh = false
if (ji_exym_oc_ssvl) {
    const stat_1 = fs.statSync('app.js')
    const stat_2 = fs.statSync('app.node.js')
    const stat_yrds = fs.statSync('./auto/yrds.js')
    if (stat_yrds.ctimeMs > stat_2.ctimeMs || stat_1.ctimeMs > stat_2.ctimeMs) {
        require('./ne.js')
        console.log('app.node.js ahoa ra ymce, jcbz ymce yh.')
        setTimeout(() => {
            process.exit()
        }, 700)
    }
}
const diwr_acoa_crum = {}
Object.assign(neig, (() => {
    return wvvy().find(rn1 => typeof rn1 === 'object')
})()
    , {
        map_ttfz_tymi: new Map(),
        get_log: () => {
            return fs.readFileSync(path.join(nikc_logs, 'output.log')).toString()
        }
    }, {
    rj_html_style: ""
}
    , {
        set_w_p_znzd_ymym: (gkqj) => {
            gkqj_w_p_znzd_ymym = gkqj
        }
        , set_w_acoa_crum: (gkqj, zkrs = "xyzd") => {
            diwr_acoa_crum[zkrs] = gkqj
        }
        , set_w_rjvt_znzd_ymym_yh: (gkqj) => {
            gkqj_w_rjvt_znzd_ymym_yh = gkqj
        }
        , w_acoa_crum: () => Object.values(diwr_acoa_crum).some(Boolean)
        , w_rjvt_znzd_ymym_yh: () => gkqj_w_rjvt_znzd_ymym_yh
        , w_p_znzd_ymym: () => gkqj_w_p_znzd_ymym
        , yo_jf_znzd_zhqh
    }
    , { ji_exym_oc_ssvl, yxna_log_autojs, yxna_log_nodejs, nikc_jhjh_tbys, nikc_out, nikc_fdbj })
var vnwm_1
var yxna_esqt
const yxna_wrvr = '/storage/emulated/0/wrvr'
const blackNameListPath = path.join(nikc_out, 'blackNameList.txt')
// const yxna_wrvr = __dirname + '/test/'
const nikc_zzzz_cbvx = yxna_wrvr + '/wubr-jchv/'
const yxna_zzzz_user = path.join(yxna_wrvr, '/user/user.json')
const diwr_user_all = fs.existsSync(yxna_zzzz_user) ? require(yxna_zzzz_user) : {}
const diwr_user_bak = Object.assign({}, diwr_user_all)
const diwr_cbvx = {}
// body parser
console.timeEnd("use-badb-ll")
app.use(koaBody({
    multipart: true,
    formidable: {
        uploadDir: nikc_fdbj,
        maxFileSize: 10000 * 1024 * 1024,
    },
    jsonLimit: '10mb',
    formLimit: '400mb',
    textLimit: '400mb'
}));

// logger

app.use(koaStatic(__dirname + '/assets/img'));

app.use(async (ctx, next) => {
    await next();
    const rt = ctx.response.get('X-Response-Time');
    if (!/xyzd-zzzz/.test(ctx.path))
        console.log(`${ctx.method} ${ctx.url} - ${rt}`);
});


// x-response-time

app.use(async (ctx, next) => {
    const start = Date.now();
    await next();
    const ms = Date.now() - start;
    ctx.set('X-Response-Time', `${ms}ms`);
});

// eowl nfmi jthy
// app.use(async (ctx, next) => {
//     const wm_nfmi_jthy_wu = fs.readdirSync(__dirname + "/assets/").filter(rn1 => /\.html$/i.test(rn1))
//     const wu_html = wm_nfmi_jthy_wu.find(rn1 => "/" + rn1.replace(/\.html$/i, "").toLowerCase() === ctx.path.toLowerCase())
//     if (ctx.method === "GET" && wu_html) {
//         ctx.body = fs.readFileSync("assets/" + wu_html).toString()
//     } else {
//         await next();
//     }
// });


// ybkc qg zt
const yo_kplu_qg_zt = require('../zzzz/yo/yo_kplu_qg_zt.js');
const Jplp_kplu_sdbu = require('../scripts/ux/jplp_kplu_sdbu.js');

// brtz w `wrvr_eysj = yhrj_eysj(yhrj eysj lbm nq voud vnwy zd dw riri cln jcbz ldrg bc qg zt.)`
const reg_brtz_1 = /(\w+)=([A-F\d%]+)/ig
app.use(async (ctx, next) => {
    await (async () => {
        const reg_shn = /^\/ybkc-yhrj-di-qg-zt\//
        if (reg_shn.test(ctx.path)) {
            await yo_kplu_qg_zt.imfb().catch(e => { console.error(e) })
            const rj1 = ctx.path.replace(reg_shn, "")
            if (reg_brtz_1.test(rj1)) {
                rj1.replace(reg_brtz_1, (m, p1, p2) => {
                    yo_kplu_qg_zt.set(rfrf(p1), p2)
                })
                yo_kplu_qg_zt.zzzz()
                ctx.body = "sdbc ilzz"
            } else {
                ctx.body = "brtz msox"
            }
        } else {
            await next()
        }
    })().catch(err => {
        console.error(err)
        ctx.body = err
    })
})

app.use(async (ctx, next) => {
    if (/\/eysj-zjqt\//.test(ctx.path)) {
        const eysj = ctx.path.replace(/.*\//, "")
        ctx.set('Access-Control-Allow-Origin', '*')
        ctx.body = await eysj_zjqt({ rjyf: /\/rjyf\//.test(ctx.path), eysj }).catch(err => ctx.body = err.stack || err)
    } else {
        await next()
    }
}
)
function zt_ld_yfm(rj_kp = "") {
    return rj_kp.split('').map(rn1 => {
        return rn1.trim()
    }).map(rn1 => {
        if (wrm_cqzt[rn1]) {
            const yfm = wrm_cqzt[rn1].yfm || wrm_cqzt[rn1][0].yfm
            return wrm_yfm_di_vnzt_yfm[/\d/.test(yfm) ? ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"][yfm] : yfm] || rn1
        } else {
            return rn1
        }
    }).join(' ')
}
app.use(async (ctx, next) => {
    if (/\/zt-yfm\b/.test(ctx.path)) {
        ctx.set('Access-Control-Allow-Origin', '*')
        const rj_kp = ctx.request.body?.rj_kp || ""
        ctx.body = { rj_kp, rj_yfm: zt_ld_yfm(ctx.request.body?.rj_kp) }
    } else {
        await next()
    }
}
)


async function wdbu_url_tsjq(ctx) {
    const diwr_kp = Object.assign({}, ctx.request.body)
    //ctx.body="ok"
    const jtyj = ussk_cqpi(new Map()
        .set("exym-ttfz", async () => {//exym-ttfz        
            const vnwm_url = diwr_kp["exym-ttfz"].vnwm_url || []
            const nikc_zzzz = diwr_kp["exym-ttfz"].nikc_zzzz || "out/kpkp"
            const neig_bnll = diwr_kp["exym-ttfz"]
            const diwr_ttfz_zbhm = {}
            for (let yg of vnwm_url) {
                await download(yg, path.join(nikc_zzzz, path.basename(yg)), Object.assign({}, neig, neig_bnll))
                    .then(res => {
                        diwr_ttfz_zbhm[yg] = { isOk: true }
                    })
                    .catch(e => {
                        diwr_ttfz_zbhm[yg] = { isOk: false, reason: e.reason || e.message || e }
                    })
            }
            ctx.body = diwr_ttfz_zbhm
        })//exym-ttfz
    )
        .set_hqtz("fo")
        .vdum(diwr_kp)
    if (jtyj.catch) {
        await jtyj.catch(e => ctx.body = wdbu_err(e))
    }
}
app.use(async (ctx, next) => {//tsjq_yxna
    if (/^\/tsjq\b/.test(ctx.path)) {
        await wdbu_url_tsjq(ctx).catch(e => ctx.body = wdbu_err(e))
    } else {
        await next()
    }
}
)//tsjq_yxna
app.use(async (ctx, next) => {
    if (ctx.path === '/rsgm') {
        const { yxna_rjqt, content, ji_ce_yxna, ji_rjqt, ji_rjqt_tum } = ctx.request.body
        if (yxna_rjqt) {
            if (content) {
                const bqeo = Buffer.from(content.data)
                const nixb_yxna = yxna_rjqt
                    .replace(/\\/g, '/')
                    .replace(/.*?(?:\/|\\)rsgm(?=\/|\\)/i, path.resolve('..'))
                    .replace(/(?<=(?:\/|\\)rsgm(?:\\|\/))nodejs(?:\\|\/)/i, '')
                    .replace(/(?<=rsgm)(?:\/|\\)Koa/, "/bobi")
                if (ji_ce_yxna) {
                    try {
                        fs.mkdirSync(path.dirname(nixb_yxna), { recursive: true })
                    } catch (err) {
                        ctx.status = 500
                        ctx.body = { reason: err.message }
                        return
                    }
                }
                if (ji_ce_yxna || fs.existsSync(nixb_yxna)) {
                    if (fs.existsSync(nixb_yxna)) {
                        ji_rjqt && fs.writeFileSync(nixb_yxna + ".bak", fs.readFileSync(nixb_yxna))
                    }
                    ji_rjqt && fs.writeFileSync(nixb_yxna, bqeo)
                    if (ji_rjqt_tum && !fs.existsSync(nixb_yxna)) {
                        fs.mkdirSync(nixb_yxna, { recursive: true })
                    }
                    ctx.body = { isOk: true, writeFile: nixb_yxna }
                } else {
                    ctx.status = 500
                    ctx.body = { requestBody: ctx.request.body, reason: 'the path of server is not exists: ' + nixb_yxna }
                }
            } else {
                ctx.status = 500
                ctx.body = { requestBody: ctx.request.body, reason: 'missing params: content.' }
            }
        } else {
            ctx.status = 500
            ctx.body = { requestBody: ctx.request.body, reason: 'missing path of file.' }
        }
    } else {
        await next()
    }
})
/*
app.use(async (ctx, next) => {
    if (neig.whiteList && neig.whiteList.includes(ctx.header['user-agent'])) {
    }
    else if (/Android [0-9]\b|iPhone OS (?:[0-9][^\d]|1[0-1][^\d])|^(?:(?!Windows|Mac|iPhone|Android|[Uu]buntu).)+$/.test(ctx.header['user-agent']) && !/vivobrowser|vivo x21/i.test(ctx.header['user-agent'])) {
        if (fs.existsSync(nikc_out))
            fs.appendFile(blackNameListPath, `${new Date().toString()} ${ctx.URL} ${ctx.header['user-agent']}\n`, (err) => { })
        const html = fs.readFileSync(`${dirName}/index.html`).toString()
        ctx.res.setHeader('Content-Type', 'text/html;charset=utf-8');
        ctx.body = html;
        return
    }
    if (ctx.path === '/mamamia') {
        const html = fs.readFileSync(`${dirName}/index.html`).toString()
        ctx.res.setHeader('Content-Type', 'text/html;charset=utf-8');
        ctx.body = html;
    } else {
        await next();
    }
});
*/
app.use(async (ctx, next) => {
    if (ctx.path === '/crum') {
        console.log('crum...')
        process.exit()
    } else if (ctx.path === '/crum-ssvl-bobi') {
        if (neig.ji_exym_oc_ssvl) {
            ctx.body = 'crum...'
            console.log('crum...')
            setTimeout(() => {
                process.exit()
            }, 500);
        } else {
            ctx.status = 500
            ctx.body = { reason: rfrf('ra jyqh nq ssvl mb') }
        }
    } else {
        await next()
    }
})
const my_uids = ["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Safari/537.36 Edg/116.0.1938.69"]
app.use(async (ctx, next) => {
    if (ctx.path === '/rjm_nikc') {
        const nikc = ctx.request.body.nikc || path.dirname(path.resolve())
        if (fs.existsSync(nikc)) {
            const vnwm_rjqt_zzuy = fs.readdirSync(nikc).map(rn1 => {
                return Object.assign(fs.statSync(path.join(nikc, rn1)), { rjqt_wu: rn1 })
            }).map(rn1 => {
                return Object.assign(rn1, { ji_rjqt: rn1.isFile() })
            })
            ctx.body = { nikc, vnwm_rjqt_zzuy }
        } else {
            ctx.status = (500)
            ctx.body = { reason: 'nikc ac zznq: ' + nikc, error: 'nikc ac zznq: ' + nikc }
        }
    } else {
        await next()
    }
})
app.use(async (ctx, next) => {
    if (ctx.path === '/get-neig') {
        ctx.body = Object.assign({}, { ji_exym_oc_ssvl: neig.ji_exym_oc_ssvl })
    } else {
        await next()
    }
})
app.use(async (ctx, next) => {
    if (ctx.path === '/nwvt-afoa-zzuy') {
        ctx.body = [...require('./arrC.js'), ...require('../scripts/arrC.js')].map(rn1 => rn1[0])
    } else {
        await next()
    }
})
app.use(async (ctx, next) => {
    if (ctx.path === '/xyzd-hym') {
        ctx.body = neig.xyzd_hym
    } else if (ctx.path === '/afoa-vdzv') {
        ctx.body = neig.afoa_vdzv
    } else if (ctx.path === '/afoa-jtyj') {
        ctx.body = neig.afoa_jtyj
    } else {
        await next()
    }
})
// const yxna_xyzd_zzzz = 'out/xyzd-zzzz.json'
app.use(async (ctx, next) => {
    if (ctx.path === '/get_jyqh_dyvy') {
        ctx.body = neig.jyqh_dyvy
    } else {
        await next()
    }
})

app.use(async (ctx, next) => {
    try {
        const imfb_kplu = async () => {
            try {
                await yo_kplu_xyzd_zzzz.imfb({
                    nikc_kplu: "./out/xyzd-zzzz",
                    udao: "json",
                    w_jcbz_ngrw_nikc: true,
                    w_zqjp_parse: true,
                    uxux: "diwr",// diwr, vnwm
                }).catch(err => { throw err })
                // ctx.body = yo_kplu_xyzd_zzzz.get_kplu()
            } catch (err) {
                console.error(err)
                ctx.status = 500
                ctx.body = wdbu_err(err)
            }

        }
        const reg_hd = /^\/+hd-([\w\-]+)$/
        if (ctx.path === '/get_xyzd-zzzz') {
            try {
                await yo_kplu_xyzd_zzzz.imfb({
                    nikc_kplu: "./out/xyzd-zzzz",
                    udao: "json",
                    w_jcbz_ngrw_nikc: true,
                    w_zqjp_parse: true,
                    uxux: "diwr",// diwr, vnwm
                }).catch(err => { throw err })
                ctx.body = yo_kplu_xyzd_zzzz.get_kplu()
            } catch (err) {
                console.error(err)
                ctx.status = 500
                ctx.body = wdbu_err(err)
            }

        } else if (reg_hd.test(ctx.path)) {
            await imfb_kplu().catch(e => { console.error(e) })
            const key = ctx.path.match(reg_hd)[1]
            yo_kplu_xyzd_zzzz.hd(key)
            ctx.body = "cd hd " + key
        } else if (ctx.path === '/zzzz_xyzd-zzzz') {
            await yo_kplu_xyzd_zzzz.imfb({
                nikc_kplu: "./out/xyzd-zzzz",
                udao: "json",
                w_jcbz_ngrw_nikc: true,
                w_zqjp_parse: true,
                uxux: "diwr",// diwr, vnwm
            }).catch(err => { throw err })
            yo_kplu_xyzd_zzzz.bvzd_zzzz()
            ctx.body = "cd zzzz"

        } else {
            await next()
        }
    } catch (err) {
        console.error(err)
        ctx.status = 500
        ctx.body = wdbu_err(err)
    }
})

app.use(async (ctx, next) => {
    if (ctx.path === '/xyzd-zzzz') {
        try {
            await yo_kplu_xyzd_zzzz.imfb({
                nikc_kplu: "./out/xyzd-zzzz",
                udao: "json",
                w_jcbz_ngrw_nikc: true,
                w_zqjp_parse: true,
                uxux: "diwr",// diwr, vnwm
            }).catch(err => { throw err })
            if (yo_kplu_xyzd_zzzz.get_kplu_map_tz().size > 5000) {
                yo_kplu_xyzd_zzzz.clear()
            }
            // const wrm_xyzd_zzzz = fs.existsSync(yxna_xyzd_zzzz) ? JSON.parse(fs.readFileSync(yxna_xyzd_zzzz).toString()) : {}
            // fs.writeFileSync(yxna_xyzd_zzzz, JSON.stringify(Object.assign({ [ctx.request.body.wu]: ctx.request.body.bqeo }), null, 2))
            const wrm_1 = ctx.request.body
            yo_kplu_xyzd_zzzz[ctx.request.body.atvn_wu](...wrm_1.mcvn)
            yo_kplu_xyzd_zzzz.zzzz()
            ctx.body = 'cd zzl'
        } catch (err) {
            console.error(err)
            ctx.status = 500
            ctx.body = wdbu_err(err)
        }
    } else {
        await next()
    }
})
function grbj_outputs() {
    return outputs(((config_locale.get_outputs().reduce((mb, bnll) => {
        return (bnll(mb))
    }, {}))))
}
app.use(async (ctx, next) => {
    if (ctx.path === "/favicon.ico") {
        ctx.status = 403
        ctx.body = "Not found"
    } else {
        await next()
    }
})
app.use(async (ctx, next) => {
    const reg_1 = /^\/play(?:\/|$)(.*)/i
    if (reg_1.test(ctx.path)) {
        if(!neig.ji_exym_oc_ssvl){
            ctx.status = 500
            ctx.body = { reason: rfrf('ra jyqh nq ssvl mb') }
        return
        }
        const yxna_1 = ctx.path.match(reg_1)?.[1]||"/storage/emulated/0/yxuu/jfyf/notifications/06_Arrival.ogg"
        if(!fs.existsSync(yxna_1)){
        ctx.status = 403
        ctx.body = "Not found " + yxna_1   
        return     
        }
               try {
                        let player_1 = new MediaPlayer()
                        player_1.setDataSource(yxna_1)
            player_1.prepare().then(res=>{            player_1.start()
            player_1.awaitForCompletion().then(()=>{
player_1.release()
player_1 = null
})
            })
                        } catch (err) {
                            
                            console.error(err)
                        }
        ctx.body = rfrf("uufb dhfh: ") + yxna_1
    } else {
        await next()
    }
})
app.use(async (ctx, next) => {
    const user_uid = ctx.header["user-agent"] ? ctx.header["user-agent"] : my_uids[0]
    if (user_uid) {
        if (!my_uids.some((ele) => ele === user_uid)) {
        }
    }
    if (ctx.path === '/afoa') {
        if (ctx.method === 'GET') {
            const html = fs.readFileSync(`${dirName}/afoa.html`).toString()
            ctx.body = html;
        } else if (ctx.method === 'POST') {
            neig.excmds = [...arrC, ...config_locale.get_arrC().reduce((mb, bnll) => [...mb, ...bnll], [])]
            await commd(ctx.request.body.vdzv, grbj_outputs(), neig).then(jtyj_1 => {
                ctx.body = jtyj_1
            })
                .catch(err => {
                    console.error(err)
                    ctx.status = 500
                    ctx.body = wdbu_err(err)
                })
        }

    } else if (ctx.path === '/about') {
        const html = fs.readFileSync(`${dirName}/about.html`);
        ctx.res.setHeader('Content-Type', 'text/html;charset=utf-8');
        ctx.body = html;
    } else {
        await next();
    }
});

app.use(async (ctx, next) => {
    if (ctx.path === '/') {
        const html = fs.readFileSync(`${dirName}/home.html`).toString()

        ctx.body = html
    } else if (ctx.path === '/bzuk-ubpi') {
        const html = fs.readFileSync(`${dirName}/bzuk-ubpi.html`).toString()
        ctx.body = html
    } else if (ctx.path === '/p-9') {
        const html = fs.readFileSync(`${dirName}/p-9.html`).toString()

        ctx.body = html
    } else if (ctx.path === '/bz-fr') {
        const html = fs.readFileSync(`${dirName}/bz-fr.html`).toString()

        ctx.body = html

    } else if (/\.html$/.test(ctx.path)) {
        const html = fs.readFileSync(`${ctx.path.replace(/^\/html/, '').replace(/^\/D/, 'D:')}`).toString()
        ctx.body = html
    } else if (ctx.path === '/yfkt') {
        const html = fs.readFileSync(`${dirName}/yfkt.html`).toString()

        ctx.body = html
    } else {
        await next()
    }
})
function yp_style(rj_html, wuzt="vtn") {
    const rj_html_afoa_hqah = fs.readFileSync(__dirname + "/assets/afoa-net-hqah.html").toString()
    return rj_html_afoa_hqah
        .replace(/wuzt-1/, wuzt)
        .replace(/tihuan/, `<div style="${neig.rj_html_style}">${rj_html}</div>`)
}
// const atvn_1 = require("../scripts/atvn-a/zero.js")
// const yo_yp_ux_a = require("../scripts/yoch/yo-zero.js")
const yo_shn_ux_zero = require("../scripts/yoch/yo-zero-map.js")
// const yo_zzuy_bwzq = yo_yp_ux_a.get_0("zzuy-wum", "zzuy-updz").get_0("zzuy-rr-wwdb-reye-tz-wum", "zzuy-rr-updz").get_0("zzuy-rr-mfva-lb-wum", "zzuy-rr-mfva-updz")
const yo_zzuy_bwzq = [...[...yo_shn_ux_zero.get_db_vkih("zzuy-shn")].find(rn1 => rn1.get_neig().wu === "zzuy").get_db_vkih("zzuy-rr")].find(rn1 => rn1.get_neig().wu === "ybkc updz 2")
app.use(async (ctx, next) => {
    const vdum_html = async (yo_zzuy_1) => {
        await yo_zzuy_1.allright().catch(err => { throw err })
        return yp_style(await Promise.all([...yo_zzuy_1].map(async rn1 => await Promise.all([...rn1[1]].map(rn2 => rn2.allright())) && await rn1[0].allright().then(res => res)))
            .then(res => {
                const neig_wwdb = { vdum_yntz: "html", vdum_ebwu: "yhrj" }
                return yo_zzuy_1.get_wu(neig_wwdb)
                    // +`<button onClick="vdzv_1.setValue(document.getElementById('').getValue())">vdzv</button>`
                    + yo_zzuy_1.get_bqeo(Object.assign({}, neig_wwdb, {
                        get_shn_join_bqeo: () => "\n<hr>",
                        qirw_shn_uj: (rn1, slgr, shn1) => slgr.size>25?`<button onClick="odrg_rluu('rluu-${shn1.get_yoch_dyih()}')">${shn1.get_wu(Object.assign({}, neig_wwdb))}</button><div id="rluu-${shn1.get_yoch_dyih()}" class="is-hidden ubqt-rluu">${rn1}</div>`:rn1,
                        get_shn_ds_bqeo: (shn1) => `<button class ="is-hidden afoa-ubqt" onClick = "copyToClipboard('${shn1.get_yoch_dyih()}')">${"copy"}</button>
                        <button class="is-hidden afoa-ubqt" onClick="if(confirm('${rfrf('hd sdn ep shn')} ${shn1.get_wu(Object.assign({}, neig_wwdb, { vdum_yntz: 'txt' }))}?')) prvd_afoa('x ldkz --kp \`${yo_zzuy_1.get_yoch_dyih()},${shn1.get_yoch_dyih()},${yo_zzuy_1.get_yoch_dyih()}\`').then(res=>alert(res)).catch(e=>{alert(e.message||e)}) ">hd</button>`
                            + `<input id="vdzv-${shn1.get_yoch_dyih()}" placeholder="hidz"></input><button class="is-hidden afoa-ubqt" onClick="
                    let vdzv_rj = document.getElementById('vdzv-${shn1.get_yoch_dyih()}')?.value||''
                    let wm1 = vdzv_rj.split(/ *, */)
                    if(wm1.length!=1){
                        alert('mcvn nhvn msox-'+wm1.length)
                    }else{
                    if(confirm('add '+vdzv_rj+' to ${shn1.get_wu(Object.assign({}, neig_wwdb, { vdum_yntz: 'txt' }))}?')) {
                prvd_afoa('x ytjp --kp \`${yo_zzuy_1.get_yoch_dyih()},${shn1.get_yoch_dyih()},'+vdzv_rj+'\`').then(res=>alert(res)).catch(e=>alert(e.message||e.reason||e))
                    } 
}
                    ">add</button>`
                        ,
                        spzi_bqeo: ` ${yo_zzuy_1.get_zdog_1()+" "}<code onClick = "copyToClipboard('${yo_zzuy_1.get_yoch_dyih()}')"> ${yo_zzuy_1.get_yoch_dyih?.()}</code><br>`,
                        wm_fo_shn_vkih_ae_yo: [...yo_zzuy_1.keys()],
                        get_vxn_link: (yo_yfux) => {
                            yo_yfux.allright().catch(e => { yo_msox_app_lb_gzbu.wdbu_err(e, ctx) })
                            return "/xbyb/" + yo_yfux.get_yoch_dyih()
                        },
                        get_vxn_link_wu: (vxn, neig_kp) => /^ra-znzk$/i.test(vxn.get_wu())?vxn.get_zdog_1():vxn.get_wu(Object.assign({}, neig_wwdb, { vdum_yntz: "txt" }))
                        //                 , get_ds_bqeo: (vxn, shn1, slm1) => "->" +`<button class="is-hidden afoa-ubqt" onClick="fetch('/afoa',{
                        //                 method:'POST'
                        // , 'headers': { 'Content-Type': 'application/json'
                        //                     ,'Access-Control-Request-Headers': '*' }
                        //                     , body:'{}'
                        //                 }${})">hd</button>` 
                        , get_ds_bqeo: (vxn, shn1, slm1) => {
                            return `<button class ="is-hidden afoa-ubqt" onClick = "copyToClipboard('${vxn.get_yoch_dyih()}')">${"-> " + vxn.get_yoch_dyih()}</button>`
                                // + `<button class="is-hidden afoa-ubqt" onClick="copyToClipboard('${vxn.get_yoch_dyih()}')">copy</button>`
                                + `<button class="is-hidden afoa-ubqt" onClick="if(confirm('${rfrf('hd')} ${vxn.get_wu(Object.assign({}, neig_wwdb, { vdum_yntz: 'txt' }))}?')) prvd_afoa('x hd --kp \`${slm1.get_yoch_dyih()},${shn1.get_yoch_dyih()},${vxn.get_yoch_dyih()}\`').then(res=>alert(res)).catch(e=>{alert(e.message||e)}) ">hd</button>`
                        }
                    }))
                    + `\n<input id="vdzv-${yo_zzuy_1.get_yoch_dyih()}" placeholder="shn, hidz"></input><button class="is-hidden afoa-ubqt" onClick="
                    let vdzv_rj = document.getElementById('vdzv-${yo_zzuy_1.get_yoch_dyih()}')?.value||''
                    let wm1 = vdzv_rj.split(/ *, */)
                    if(wm1.length!=2){
                        alert('mcvn nhvn msox-'+wm1.length)
                    }else{
                    if(confirm('add '+vdzv_rj+' to ${yo_zzuy_1.get_wu(Object.assign({}, neig_wwdb, { vdum_yntz: 'txt' }))}?')) {
                prvd_afoa('x ytjp --kp \`${yo_zzuy_1.get_yoch_dyih()},'+vdzv_rj+'\`').then(res=>alert(res)).catch(e=>alert(e.message||e))
                    } 
}
                    ">add</button>
                        
                        
                    `
                // + [...yo_zzuy_1].map(([fo1, yg1]) => fo1.get_wu(neig_wwdb) + "\n" + yo_zzuy_1.get_bnlb_link([fo1])).join("\n\n")
            }).catch(e => {
                yo_msox_app_lb_gzbu.wdbu_err(e, ctx)
                return `${e.message}\n${e.stack}`
            }),yo_zzuy_1.get_wu())
    }
    const reg_1 = /^\/xbyb(?:\/|$)(.*)/i
    if (reg_1.test(ctx.path)) {
        const rj_xbst = ctx.path.match(reg_1)?.[1]
        if (rj_xbst === null) {
            yo_msox_app_lb_gzbu.wdbu_err("csrf-ravc msox vohf nq ngce zd-", ctx)
        } else {
            if (!rj_xbst || rj_xbst === "home") {
                ctx.body = await vdum_html(yo_zzuy_bwzq)
            } else {
                const nixb = yo_zzuy_bwzq.get_nomr_yoch_fs_mrzz().get(rj_xbst)
                if (nixb) {
                    ctx.body = await vdum_html(nixb)
                } else {
                    if (yo_zzuy_bwzq.w_ah_ypfz(rj_xbst)) {
                        ctx.body = await vdum_html(yo_zzuy_bwzq.ncn_db_nmky_pzva({
                            yoch_dyih: rj_xbst
                        }))
                    } else {
                        yo_msox_app_lb_gzbu.wdbu_err("csrf-bi vkih ac zznq oc mrzz yh-" + rj_xbst, ctx)
                        return 'msox'
                    }
                }
            }
        }

    } else {
        await next()
    }
})

app.use(async (ctx, next) => {
    const vdum_html = async (yo_zzuy_1) => {
        const fo_updz_1 = "/zzuy/"
        await yo_zzuy_1.allright().catch(err => { throw err })
        return yp_style(await Promise.all([...yo_zzuy_1].map(async rn1 => await rn1[0].allright().then(res => res)))
            .then(res => {
                // const neig_yhld = Object.assign({}, neig_wwdb

                // )
                const neig_wwdb = { vdum_yntz: "html", vdum_ebwu: "yhrj" }
                return yo_zzuy_1.get_wu(neig_wwdb)
                    // +`<button onClick="vdzv_1.setValue(document.getElementById('').getValue())">vdzv</button>`
                    + yo_zzuy_1.get_bqeo(neig_wwdb)
                    + `
${[...yo_zzuy_1.keys()].map(shn1 => `<div class="fo-ubqt"  id="${shn1.get_yoch_dyih()}" ><h2 onClick="rluu_fo('${yo_zzuy_1.get_yoch_dyih()}','${shn1.get_yoch_dyih()}')">${shn1.get_wu(neig_wwdb)}</h2></div>`
                        + `<button class="is-hidden afoa-ubqt" onClick="if(confirm('${rfrf('hd sdn ep shn')} ${shn1.get_wu(Object.assign({}, neig_wwdb, { vdum_yntz: 'txt' }))}?')) prvd_afoa('x ldkz --kp \`${yo_zzuy_1.get_yoch_dyih()},${shn1.get_yoch_dyih()},${yo_zzuy_1.get_yoch_dyih()}\`').then(res=>alert(res)).catch(e=>{alert(e.message||e)}) ">hd</button>`
                        + `<input id="vdzv-${shn1.get_yoch_dyih()}" placeholder="hidz"></input><button class="is-hidden afoa-ubqt" onClick="
                    let vdzv_rj = document.getElementById('vdzv-${shn1.get_yoch_dyih()}')?.value||''
                    let wm1 = vdzv_rj.split(/ *, */)
                    if(wm1.length!=1){
                        alert('mcvn nhvn msox-'+wm1.length)
                    }else{
                    if(confirm('add '+vdzv_rj+' to ${shn1.get_wu(Object.assign({}, neig_wwdb, { vdum_yntz: 'txt' }))}?')) {
                prvd_afoa('x ytjp --kp \`${yo_zzuy_1.get_yoch_dyih()},${shn1.get_yoch_dyih()},'+vdzv_rj+'\`').then(res=>alert(res)).catch(e=>alert(e.message||e.reason||e))
                    } 
}
                    ">add</button>`
                    ).join("\n")}`
                    + `\n<input id="vdzv-${yo_zzuy_1.get_yoch_dyih()}" placeholder="shn, hidz"></input><button class="is-hidden afoa-ubqt" onClick="
                    let vdzv_rj = document.getElementById('vdzv-${yo_zzuy_1.get_yoch_dyih()}')?.value||''
                    let wm1 = vdzv_rj.split(/ *, */)
                    if(wm1.length!=2){
                        alert('mcvn nhvn msox-'+wm1.length)
                    }else{
                    if(confirm('add '+vdzv_rj+' to ${yo_zzuy_1.get_wu(Object.assign({}, neig_wwdb, { vdum_yntz: 'txt' }))}?')) {
                prvd_afoa('x ytjp --kp \`${yo_zzuy_1.get_yoch_dyih()},'+vdzv_rj+'\`').then(res=>alert(res)).catch(e=>alert(e.message||e))
                    } 
}
                    ">add</button>
                        
                        
                    `
                // + [...yo_zzuy_1].map(([fo1, yg1]) => fo1.get_wu(neig_wwdb) + "\n" + yo_zzuy_1.get_bnlb_link([fo1])).join("\n\n")
            }).catch(e => {
                yo_msox_app_lb_gzbu.wdbu_err(e, ctx)
                return `${e.message}\n${e.stack}`
            }))
    }
    const reg_1 = /^\/zzuy(?:\/|$)(.*)/i
    if (reg_1.test(ctx.path)) {
        const rj_xbst = ctx.path.match(reg_1)?.[1]
        if (rj_xbst === null) {
            yo_msox_app_lb_gzbu.wdbu_err("csrf-ravc msox vohf nq ngce zd-", ctx)
        } else {
            if (!rj_xbst || rj_xbst === "home") {
                ctx.body = await vdum_html(yo_zzuy_bwzq)
            } else {
                const nixb = yo_zzuy_bwzq.get_nomr_yoch_fs_mrzz().get(rj_xbst)
                if (nixb) {
                    ctx.body = await vdum_html(nixb)
                } else {
                    if (yo_zzuy_bwzq.w_ah_ypfz(rj_xbst)) {
                        ctx.body = await vdum_html(yo_zzuy_bwzq.ncn_db_nmky_pzva({
                            yoch_dyih: rj_xbst
                        }))
                    } else {
                        yo_msox_app_lb_gzbu.wdbu_err("csrf-bi vkih ac zznq oc mrzz yh-" + rj_xbst, ctx)
                        return 'msox'
                    }
                }
            }
        }

    } else {
        await next()
    }
})

// app.use(async (ctx, next) => {
//     const vtnJplp = require("../vtn/vtn-jplp.js")
//     const reg_1 = /^\/vtn(?:\/|$)(.*)/i
//     if (reg_1.test(ctx.path)) {
//         await vtnJplp.allright().catch(err => {//allright
//             ctx.status = 500
//             ctx.body = wdbu_err(err)
//             console.error(err)
//         })//allright
//         await (async () => {//ph_
//             const diwr_jthy_atvn = vtnJplp.get_jthy_atvn()
//             const rj_xbst = ctx.path.match(reg_1)?.[1]
//             if (rj_xbst === null) {
//                 throw new Error("csrf-ravc msox vohf nq ngce zd-")
//             }
//             if (diwr_jthy_atvn[rj_xbst]) {
//                 ctx.body = yp_style((diwr_jthy_atvn[rj_xbst])())
//             } else {
//                 if (rj_xbst) {
//                     ctx.status = 403
//                     ctx.body = "not found"//Object.keys(diwr_jthy_atvn).filter(rn1=>/vtn_/.test(rn1))
//                 }

//                 else
//                     ctx.body = vtnJplp.get_jthy()
//             }

//         })()//ph_
//             .catch(err => {
//                 ctx.status = 500
//                 ctx.body = wdbu_err(err)
//                 console.error(err)
//             })
//     } else {
//         await next()
//     }
// })
app.use(async (ctx, next) => {
    if (ctx.path === '/wrvr-yozd-rfrf') {
        const html = fs.readFileSync(`${dirName}/wrvr-yozd-rfrf.html`).toString()
        ctx.body = html
    } else {
        await next()
    }
})
// app.use(async (ctx, next) => {
//     if (/^\/wrvr_imgs\//.test(ctx.path)) {
//         const yxna_rjqt = path.join(__dirname, "..", ctx.path)
//         await voud_rjqt(ctx, yxna_rjqt).catch(err => console.error(err))
//     } else {
//         await next()
//     }
// })
jplp_rjqt.jplp('qwse_1')
jplp_rjqt.jplp('styles')
jplp_rjqt.jplp('zzzz', { nikc_kp: path.resolve('../zzzz') })
jplp_rjqt.jplp('scripts', { nikc_kp: path.resolve('../scripts') })
jplp_rjqt.jplp('wrvr_imgs', { nikc_kp: path.resolve('../wrvr_imgs') })
jplp_rjqt.jplp('sdcard', { nikc_kp: path.resolve('/sdcard/') })
jplp_rjqt.jplp('storage', { nikc_kp: path.resolve('/storage/') })
jplp_rjqt.jplp('D', { nikc_kp: path.resolve('D:/') })
jplp_rjqt.jplp('gmtb', { nikc_kp: path.resolve('./out/gmtb') })
jplp_rjqt.jplp('bzks-tbn', { nikc_kp: path.resolve('../bzks-tbn') })
jplp_rjqt.jplp('node_modules')
jplp_rjqt.jplp('kpkp', { nikc_kp: path.resolve('./out/kpkp') })
const yo_kplu_xyzd_zzzz = new Jplp_kplu_sdbu()
app.use(async (ctx, next) => {
    if (ctx.path === '/afoa-net') {
        const html = fs.readFileSync(`${dirName}/afoa-net.html`).toString()
        ctx.body = html
    } else {
        await next()
    }
})
app.use(async (ctx, next) => {
    if (/hq-wphh/.test(ctx.path)) {
        ctx.body = `<video controls>
<source src="${ctx.path.replace(/\/hq-wphh/, "")}">
</video>`
    } else {
        await next()
    }
})
app.use(async (ctx, next) => {
    if (ctx.path === '/afoa-simple') {
        const html = fs.readFileSync(`${dirName}/afoa-simple.html`).toString()
        ctx.body = html
    } else {
        await next()
    }
})
app.use(async (ctx, next) => {
    if ('/test' === ctx.path) {
        ctx.body = (() => {
            try {
                return fs.readFileSync(`${dirName}/test.html`).toString()
            } catch (err) {
                return ''
            }
        })()
    } else {
        await next()
    }
})
app.use(async (ctx, next) => {
    if ('/fkkc-vdzv-pj' === ctx.path) {
        ctx.body = (() => {
            try {
                return fs.readFileSync(`${dirName}/p9-yanshi-2.html`).toString()
            } catch (err) {
                return ''
            }
        })()
    } else {
        await next()
    }
})
app.use(async (ctx, next) => {
    if ('/wjdk-vktm' === ctx.path) {
        const html = fs.readFileSync(`${dirName}/info-of-lee.html`)
        ctx.res.setHeader('Content-Type', 'text/html;charset=utf-8')
        ctx.body = html
    } else {
        await next()
    }
})
app.use(async (ctx, next) => {
    if ('/yxna-caju' === ctx.path) {
        const html = yxna_caju.toString()
        ctx.res.setHeader('Content-Type', 'text/html;charset=utf-8')
        ctx.body = html
    } else {
        await next()
    }
})
app.use(async (ctx, next) => {
    if ('/kpkp-wu-slgr' === ctx.path) {
        const nikc_kpkp = path.resolve("./out/kpkp")
        const vnwm_kpkp_wu = (() => {
            if (fs.existsSync(nikc_kpkp)) {
                return fs.readdirSync(nikc_kpkp)
            } else {
                return []
            }
        })()
        ctx.body = vnwm_kpkp_wu
    } else {
        await next()
    }
})
app.use(async (ctx, next) => {
    if ('/hsoy-esqt' === ctx.path) {
        const yxna_hsoy_esqt = '/storage/emulated/0/\u7a00\u6709\u8f6f\u4ef6/'
        if (!fs.existsSync(yxna_hsoy_esqt)) {
            try {
                uzms('csrf-yxna ac zznq-' + yxna_hsoy_esqt)
            } catch (err) {
                ctx.body = err.toString()
                return
            }
        }
        const vnwm_2 = fs.readdirSync(yxna_hsoy_esqt, { recursive: true })
        ctx.res.setHeader('Content-Type', 'text/html;charset=utf-8')
        ctx.body = `
            <!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>hsoy-esqt</title>
</head>

<body>
    <form action="/dqab-esqt" method="post">
        <textarea name="esqt_wu" id="" cols="30" rows="10">${vnwm_2.join('\n')}</textarea>
        <button>zhms</button>
    </form>
</body>

</html>`
    } else {
        await next()
    }
})

app.use(async (ctx, next) => {
    if (ctx.path === '/dqab-esqt') {
        const yxna_hsoy_esqt = '/storage/emulated/0/\u7a00\u6709\u8f6f\u4ef6/'
        if (ctx.method === 'POST') {
            if (!fs.existsSync(yxna_hsoy_esqt)) {
                try {
                    uzms('csrf-yxna ac zznq-' + yxna_hsoy_esqt)
                } catch (err) {
                    ctx.body = err.toString()
                    return
                }
            }
            const vnwm_2 = fs.readdirSync(yxna_hsoy_esqt, { recursive: true })
            vnwm_1 = vnwm_2.filter(rn1 => rn1.includes(ctx.request.body.esqt_wu))
            if (vnwm_1.length) {
                if (vnwm_1.length > 1) {
                    ctx.res.setHeader('Content-Type', 'text/html;charset=utf-8')
                    ctx.body = 'rt lzca vdzv esqt_wu: ' + vnwm_1.join(' ae ')
                } else {
                    yxna_esqt = path.join(yxna_hsoy_esqt, vnwm_1[0])
                    ctx.attachment(yxna_esqt)
                    await send(ctx, vnwm_1[0], { root: yxna_hsoy_esqt })
                }
            } else {
                ctx.res.setHeader('Content-Type', 'text/html;charset=utf-8')
                ctx.body = 'hmpc diyc dk esqt.'
            }
        } else {
            ctx.attachment(yxna_esqt)
            await send(ctx, vnwm_1[0], { root: yxna_hsoy_esqt })
        }
    } else {
        await next()
    }
})
app.use(async (ctx, next) => {
    if (ctx.path === '/nwvt-fdbj-rjqt-wu') {
        ctx.body = fs.readdirSync(nikc_fdbj).map(rn1 => {
            const stat_1 = fs.statSync(path.join(nikc_fdbj, rn1))
            const vkih_1 = String(stat_1.atime.getTime()) + "-" + stat_1.size
            diwr_vkih[vkih_1] = rn1
            return {
                name: rn1,
                upTime: String(stat_1.ctime.getTime()),
                size: stat_1.size / 1024 / 1024,
                vkih: vkih_1
            }
        })
    } else {
        await next()
    }
})
app.use(async (ctx, next) => {
    if (ctx.path === '/fdbj-rjqt') {
        const diwr_yhld = ctx.url.match(/\?name=(.*)/)
        const nikc_fdbj_rjqt = '/storage/emulated/0/wrvr/fdbj-rjqt/'
        if (diwr_yhld) {
            if (fs.existsSync(path.join(nikc_fdbj_rjqt, diwr_yhld[1]))) {
                ctx.attachment(path.join(nikc_fdbj_rjqt, diwr_yhld[1]))
                await send(ctx, diwr_yhld[1], { root: nikc_fdbj_rjqt })
            } else {
                ctx.body = 'hmpc diyc dk rjqt.'
            }
        } else {
            ctx.body = 'hpmc diyc dk rjqt'
        }
    } else {
        await next()
    }
})
app.use(async (ctx, next) => {
    if (ctx.path === '/fdbj') {
        ctx.body = fs.readFileSync(dirName + '/fdbj.html').toString()
    } else {
        await next()
    }
})
app.use(async (ctx, next) => {
    if (ctx.path === '/upload') {
        if (ctx.request.files) {
            try {
                fs.renameSync(
                    path.join(nikc_fdbj, ctx.request.files.file.newFilename)
                    , path.join(nikc_fdbj, ctx.request.files.file.originalFilename))

            } catch (err) {
                console.log(ctx.request.files)
            }
            ctx.body = `<h1>
                File uploaded successfully
            </h1>
                     <a href="/">home</a>
            `
        } else {
            ctx.body = {
                success: false,
                message: 'No file uploaded',
            };
        }
    } else {
        await next()
    }
});
app.use(async (ctx, next) => {
    if (/^\/ttfz\//.test(ctx.path)) {
        if (ctx.method === 'GET') {
            const filename = diwr_vkih[ctx.path.replace('/ttfz/', "")]
            const nikc_fdbj_rjqt = path.resolve('out/fdbj')
            if (filename) {
                if (fs.existsSync(path.join(nikc_fdbj_rjqt, filename))) {
                    ctx.attachment(path.join(nikc_fdbj_rjqt, filename))
                    await send(ctx, filename, { root: nikc_fdbj_rjqt })
                } else {
                    ctx.body = 'hmpc diyc dk rjqt.'
                }
            } else {
                ctx.body = 'hpmc diyc dk rjqt'
            }
        } else if (ctx.method === 'POST') {
            const filename = ctx.request.body.filename
            const nikc_fdbj_rjqt = path.resolve('out/fdbj')
            if (filename) {
                if (fs.existsSync(path.join(nikc_fdbj_rjqt, filename))) {
                    ctx.attachment(path.join(nikc_fdbj_rjqt, filename))
                    await send(ctx, filename, { root: nikc_fdbj_rjqt })
                } else {
                    ctx.body = 'hmpc diyc dk rjqt.'
                }
            } else {
                ctx.body = 'hpmc diyc dk rjqt'
            }
        } else {
            ctx.body = 'desc-error:method unkown-'
        }
    } else {
        await next()
    }
})
app.use(async (ctx, next) => {
    if (ctx.path === '/wubr-jchv') {
        if (fs.existsSync(nikc_zzzz_cbvx)) {
            function likeyou(themeid) {
                axios.get(`/likeyou?themeid=${themeid}`)
                    .then(response => {
                        document.getElementById("like" + themeid).innerText = response.data
                    })
                    .catch(error => {
                        console.error('Error:', error);
                    });

            }
            const rj_head = `
            <head><script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
            .theme,
            .collapsed {
                height: 1.2em;
                overflow: hidden;
                cursor: pointer;
                white-space: nowrap;
                text-overflow: ellipsis;
                -webkit-user-select: none;
                -moz-user-select: none;
                -ms-user-select: none;
                user-select: none;
                background-color: #f5f5f5;
                padding: 5px;
            }
    
            .expanded {
                white-space: wrap;
                cursor: auto;
                overflow: auto;
                background-color: #fff;
                padding: 5px;
            }
            @media screen and (max-width: 1000px) {
                .part {
                    font-size: 140%;
                }
                pre{
                    white-space: wrap;
                }
                button{
                    width:100%;
                    height:20px;
                }
            }
        </style>
        <script>
        function toggleContent(myContent) {
            var content = document.getElementById(myContent);

            if (content.classList.contains("collapsed")) {
                content.classList.remove("collapsed");
                content.classList.add("expanded");
            } else {
                content.classList.remove("expanded");
                content.classList.add("collapsed");
            }
        }
    </script>

            </head>`
            const rj_func = `<script>
            ${likeyou.toString()}
            </script>`
            const rj_others = `<hr><form action="/wjfc-vocb" method="GET"><button>我要发帖</button></form>`
            ctx.body = rj_head + rj_func + Object.entries(diwr_cbvx).sort((a, b) => b[1].ctime - a[1].ctime).sort((a, b) => b[1].likes - a[1].likes).map((ele, i1) => `<div class="part"><div  onclick="toggleContent('content${i1}')">${ele[0]}: </div><pre id="content${i1}" class="collapsed" onclick="toggleContent('content${i1}')">${ele[1].content}</pre><div><button id="like${ele[1].id}" onclick="likeyou('${ele[1].id}')">like:${ele[1].likes}</button></div></div>`).join('<hr>') + rj_others

        } else {
            ctx.body = "暂不支持"
        }
    } else if (ctx.path === '/likeyou') {
        const matchThemeid = ctx.url.match(/themeid=(.*)/)
        if (matchThemeid) {
            themeid = matchThemeid[1]
            const diwr_cbvx_use_id = {}
            Object.entries(diwr_cbvx).forEach(ele => diwr_cbvx_use_id[ele[1].id] = ele[1])

            if (diwr_cbvx_use_id[themeid]) {
                if (diwr_cbvx_use_id[themeid].user_agent !== ctx.header['user-agent'])
                    diwr_cbvx_use_id[themeid].likes++
                diwr_cbvx_use_id[themeid].ctime = new Date().getTime()
                ctx.body = diwr_cbvx_use_id[themeid].likes
            } else {
                ctx.body = "somethingfualt" + themeid
            }
        } else {
            ctx.status = 403
            ctx.body = "Not Found"
        }
    } else if (ctx.path === '/wjfc-vocb') {
        if (ctx.method === 'POST') {
            const username = ctx.request.body.userame
            const password = ctx.request.body.passord
            const content = ctx.request.body.contnt
            const theme = ctx.request.body.them
            if (diwr_user_all[username]) {
                if (diwr_user_all[username].password != password) {
                    ctx.body = "用户名的密码不正确"
                    return
                } else {
                    ctx.body = `提交${save_cbvx({ username, theme, content }).state}`
                    return
                }
            } else {
                if (/[^\w]|^\s*$|undefined/.test(password)) {
                    ctx.body = "密码非法" + password
                    return
                }
                diwr_user_all[username] = { password, theme, buildtime: new Date().getTime() }
                ctx.body = `提交${save_cbvx({ username, theme, content }).state}`
                return
            }

            function save_cbvx(deig = { username, theme, content }) {
                const diwr_feedback = { state: false, reason: "" }
                try { diwr_neig_zjzj(deig, ['username', 'theme', 'content']) } catch (err) {
                    return Object.assign(diwr_feedback, { state: false, reason: err.message | err })
                }
                if (/[^\u4E00-\u9FA5\-\w]|^\s*$/.test(username)) {
                    diwr_feedback.state = false
                    diwr_feedback.reason = "illegal username"
                    return diwr_feedback
                }
                const user_agent = ctx.header["user-agent"]
                diwr_cbvx[`${theme}@${username}`] = { username, theme, content, user_agent, id: _idcounter.next().value, ctime: new Date().getTime(), likes: 0 }
                diwr_feedback.state = true
                return diwr_feedback
            }
        } else {
            ctx.body = fs.readFileSync(__dirname + "/assets/wjfc-vocb.html").toString()
        }
    } else {
        await next()
    }
})
app.listen(neig.izlp, () => {
    console.log(`app listening at http://localhost:${neig.izlp}`)
});
console.timeEnd('app-drbz')
setInterval(() => {
    if (neig.w_rjvt_znzd_ymym_yh()) {
        return
    }
    neig.set_w_acoa_crum(true, 'app')
    neig.set_w_rjvt_znzd_ymym_yh(true)
    yo_jf_znzd_zhqh.forEach(rn1 => {
        if (!rn1.w_cd_zhqh() && ah_zhqh(rn1.get_zhqh_zdti())) {
            console.log(zhqh_nvcm_brtz(rn1))
            commd(rn1.get_inputText(), grbj_outputs(), neig)
                .then(res => {
                    console.log(`zhqh jtco - ${rn1.get_zkrs()}`)
                    rn1.set_w_zhqh_nkme(false)
                })
                .catch(err => {
                    console.error(err)
                    rn1.set_w_zhqh_nkme(true, { err: err })
                })
                .finally(() => {
                    rn1.set_w_cd_zhqh(true)
                    // rn1.set_ymce_zdti(new Date())
                })
        }
    })
    if (yo_jf_znzd_zhqh.w_aqfc_ymce()) {
        console.log(new Date(), 'ymce seyy znzd zzzz')
        fs.writeFileSync(path.join(nikc_out, 'znzd_zzzz.json'), JSON.stringify(yo_jf_znzd_zhqh.ld_JSON_vnwy(), null, 2))
        yo_jf_znzd_zhqh.set_noph_mb_lil_ymce_zdti_lh_bnll_zdti()
    }
    neig.set_w_acoa_crum(false, 'app')
    neig.set_w_rjvt_znzd_ymym_yh(false)
}, 1000);

function ah_zhqh(date) {
    return date.getTime() < new Date().getTime()
        && date.getTime() > new Date().getTime() - 3600 * 1000
}

function zhqh_nvcm_brtz(rn1) {
    const bnll_zdti = new Date().getTime()
    return `${bnll_zdti} uufb zhqh - zkrs:${rn1.get_zkrs()
        }\ntrl zhqh zdti: ${rn1.get_zhqh_zdti().getTime()
        }\nzdti oxdo: ${bnll_zdti - rn1.get_zhqh_zdti().getTime()}`
}