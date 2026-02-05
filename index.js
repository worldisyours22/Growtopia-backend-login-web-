import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import path from 'path';
import fs from 'fs';
const app = express();
const PORT = 3000;
// @note trust proxy - set to number of proxies in front of app
app.set('trust proxy', 1);
// @note middleware setup
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
// @note rate limiter - 50 requests per minute
const limiter = rateLimit({
    windowMs: 60_000,
    max: 50,
    standardHeaders: true,
    legacyHeaders: false,
    validate: { trustProxy: false, xForwardedForHeader: false },
});
app.use(limiter);
// @note static files from public folder
app.use(express.static(path.join(process.cwd(), 'public')));
// @note request logging middleware
app.use((req, _res, next) => {
    const clientIp = req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
        req.headers['x-real-ip'] ||
        req.socket.remoteAddress ||
        'unknown';
    console.log(`[REQ] ${req.method} ${req.path} → ${clientIp}`);
    next();
});
// @note root endpoint
app.get('/', (_req, res) => {
    res.send('Hello, world!');
});
/**
 * Generate default player data matching C++ Player struct (using GTPS format)
 */
function generateDefaultPlayerData(growId, tankIdPass) {
    const now = Math.floor(Date.now() / 1000);
    return {
        // Account Info
        name: growId,
        pass: tankIdPass,
        email: "",
        growid: true,
        // Position & State
        x: -1,
        y: -1,
        state: 0,
        // Player Stats
        level: 1,
        xp: 0,
        gems: 0,
        last_world: "START",
        lo: new Date().toLocaleString(),
        // Inventory (starter items)
        inventory: [
            [18, 1], // Dirt
            [32, 1], // Seed
            [242, 13], // Punch
        ],
        bp: [],
        // Clothes/Appearance
        skin: 0x8295C3FF,
        sc: "0,0,0",
        hair: 0,
        shirt: 0,
        pants: 0,
        feet: 0,
        face: 0,
        hand: 0,
        back: 0,
        mask: 0,
        necklace: 0,
        ances: 0,
        // Guild
        guild_id: 0,
        // Bank
        bank_password: 0,
        wl_bank_amount: 0,
        dl_bank_amount: 0,
        pgl_bank_amount: 0,
        mgl_bank_amount: 0,
        igl_bank_amount: 0,
        // Achievements
        gtwl: 100,
        // Role & Titles
        adminLevel: 0,
        wls: 0,
        // Flags
        flagmay: 0,
        // Abilities
        punch: 4520,
        // Player Attributes
        lock: 0,
        n: 1,
        supp: 0,
        hs: 0,
        m_h: 0,
        d_s: 0,
        // Time tracking
        playtime: 0,
        date: Math.floor(Date.now() / 86400) + 15513, // Days since epoch
        // UI Settings
        page_item: "",
        page_number: 0,
        // Surgery (Surg)
        surgery_skill: 0,
        surgery_done: 0,
        surgery_world: "",
        // Growpass
        gp: 0,
        // Pets
        pet_name: "",
        pet_type: -1,
        pet_ID: 0,
        pet_level: 0,
        pet_xp: 0,
        Pets_health: 100,
        Pets_hunger: 150,
        Pets_Death_Times: 0,
        Pets_Builder_Lvl: 0,
        Pets_Farmer_Lvl: 0,
        Pets_Gems_Lvl: 0,
        Pets_Xp_Lvl: 0,
        // Adventure
        lives: 0,
        // Mining
        Mines_Score: 0,
        Number_License: 1,
        mines_coin: 0,
        // Farming
        bb_lvl: 0,
        bb_xp: 0,
        bb_1: 1,
        bb_2: 0,
        bb_3: 0,
        bb_4: 0,
        bb_5: 0,
        bb_p: [],
        g_lvl: 0,
        g_xp: 0,
        g_p: [],
        p_lvl: 0,
        p_xp: 0,
        p_p: [],
        ff_lvl: 0,
        ff_xp: 0,
        ff_p: [],
        s_lvl: 0,
        s_xp: 0,
        s_p: [],
        t_lvl: 0,
        t_xp: 0,
        t_p: [],
        // Magic
        magic_egg: 0,
        egg: 0,
        egg2: 0,
        // Halloween
        halloween_q1: 0,
        halloween_q2: 0,
        halloween_q3: 0,
        halloween_q4: 0,
        halloween_q5: 0,
        halloween_q6: 0,
        halloween_q7: 0,
        halloween_q8: 0,
        halloween_q9: 0,
        // Winter
        winter_seal: 0,
        winter_seal_branch_1: 0,
        winter_seal_branch_2: 0,
        winter_seal_branch_3: 0,
        winter_seal_branch_4: 0,
        staged: 0,
        s4tb: 0,
        winterfest_wishes: 0,
        winterfest_quest_1: 0,
        winterfest_quest_2: 0,
        winterfest_quest_3: 0,
        reset_winterfest_quest_1: 0,
        reset_winterfest_quest_2: 0,
        reset_winterfest_quest_3: 0,
        reset_winterfest_quest_4: 0,
        reset_winterfest_quest_5: 0,
        reset_winterfest_quest_6: 0,
        reset_winterfest_quest_7: 0,
        reset_winterfest_quest_8: 0,
        reset_winterfest_quest_9: 0,
        // Titles
        Title: {
            Mentor: false,
            Grow4Good: false,
            Doctor: false,
            OfLegend: false,
            TiktokBadge: false,
            ContentCBadge: false,
            ThanksGiving: false,
            OldTimer: false,
            WinterSanta: false,
            PartyAnimal: false,
            GrowPass_Bronze: false,
            GrowPass_Silver: false,
            GrowPass_Gold: false,
            Award_Winning: false,
        },
        // Role
        Role: {
            Role_Level: 0,
            Owner_Server: false,
            Unlimited: false,
            God: false,
            Developer: false,
            Administrator: false,
            Moderator: false,
            Vip: false,
            Cheats: false,
            BOOST: false,
            SUPER_BOOST: false,
        },
        // Life Goals
        awesomeness: 0,
        seed_goal: 0,
        gem_goal: 0,
        exp_goal: 0,
        lifegoals1: true,
        lifegoals2: true,
        lifegoals3: true,
        lifegoals_1: false,
        lifegoals_2: false,
        lifegoals_3: false,
        lifegoals_reset_day: now,
        // Biweekly Quest
        biweekly_completed: false,
        biweekly_reset_day: now,
        BiweeklyQ_1: 0,
        BiweeklyQ_2: 0,
        BiweeklyQ_3: 0,
        // Daily Login
        is_day: 0,
        claimed_daily_today: false,
        daily_login_day: now,
        daily_login: [],
        // VIP Daily
        vip_daily: [],
        vip_claimed_daily: false,
        vip_daily_day: 0,
        vip_day: 0,
        // Level Rewards
        lvl_rewards: [],
        lvl_p: [],
        // Gems Storage
        Gems_Storage: 0,
        // Warning System
        Warning: 0,
        Warning_Message: [],
        // Friends
        friends: [],
        ignored: [],
        // Trade
        trade_accept: false,
        block_trade: false,
        // Market Place
        buyp: 0,
        // Spotify
        spotify: 0,
        // Channel
        channel: "",
        // Anti Cheat
        last_x: 0.0,
        last_y: 0.0,
        speed: 1.0,
        // Autofarm
        Slot_Far: 1,
        // Verify Email
        AccountSecured: false,
        Has_Verifed: false,
        // Custom Wrench
        Wrench_Style: [],
        Wrench_Decoration: [],
        wrench_foreground_custom: 0,
        wrench_custom: 0,
        // Background Settings
        border_color: "",
        bg_color: "",
        // Event Wls
        has_claim_event_wls: false,
        // Earn Free Gems
        "EarnFreeGems.Claim": [],
        "EarnFreeGems.Quest_1": 0,
        "EarnFreeGems.Quest_2": 0,
        "EarnFreeGems.Quest_3": 0,
        "EarnFreeGems.Time": 0,
        // Anniversary
        anni_old: 0,
        // Requested Name
        requestedName: "",
        // Quest
        CQuest: false,
        CQStep: 1,
        CQProg: 0,
        C_ProgressNeeded: 0,
        CQKind: 0,
        CQItem: 0,
        // Growmoji
        grm: "(wl)|ā|0&(oops)|ą|0&(sleep)|Ċ|0&(punch)|ċ|0&(bheart)|Ĕ|0&(grow)|Ė|0&(gems)|ė|0&(gtoken)|ę|0&(cry)|ĝ|0&(vend)|Ğ|0&(bunny)|ě|0&(cactus)|ğ|0&(pine)|Ĥ|0&(peace)|ģ|0&(terror)|ġ|0&(troll)|Ġ|0&(evil)|Ģ|0&(fireworks)|Ħ|0&(football)|ĥ|0&(alien)|ħ|0&(party)|Ĩ|0&(pizza)|ĩ|0&(clap)|Ī|0&(song)|ī|0&(ghost)|Ĭ|0&(nuke)|ĭ|0&(halo)|Į|0&(turkey)|į|0&(gift)|İ|0&(cake)|ı|0&(heartarrow)|Ĳ|0&(lucky)|ĳ|0&(shamrock)|Ĵ|0&(grin)|ĵ|0&(ill)|Ķ|0&(eyes)|ķ|0&(weary)|ĸ|0&(moyai)|ļ|0&(plead)|Ľ|0&",
        // Packet stats
        as: 1,
        opc: 0,
        cc: 1,
        rb: 0,
        // Chosen items
        last_choose_block: 0,
        // Carnival
        carnivalgameswon: 0,
        Carnival_GameType: "None",
        // Card
        CardOpened: 0,
        Card_1: 0,
        Card_2: 0,
        TotalCardSucces: 0,
        // Radio
        radio: 0,
        radio2: false,
        // Credit Card
        total_credit_card: 0,
        credit_card: Math.floor(Math.random() * 10000000000000),
        // Riddles
        DailyRiddle: 0,
        // Grow Air Balloon
        g_a_b: 0,
        // Subscriber
        subscriber: false,
        // Mailbox
        mailbox: 0,
        // Booty
        booty_broken: 0,
        // Ghost
        ghost: false,
        // Invisibility
        invis: false,
        // Updated Clothes
        cfe0: false,
        // Last Edit
        last_edit: "",
        // Piñata
        pinata_day: 0,
        pinata_prize: false,
        // Pure Shadow
        pure_shadow: 0,
        // 2FA
        "2fa": 0,
        // Aura
        ca_c: 0,
        // Season
        c_s: 0,
        // Banner
        bea_1: 0,
        // Crown
        c_c_t: 15,
        Crown_Value: 1768716607,
        Crown_Value_0_0: 4294967295,
        Crown_Value_0_1: 4278255615,
        Crown_Value_0_2: 4190961919,
        Crown_Value_1_0: 633929727,
        Crown_Value_1_1: 1073807359,
        Crown_Value_1_2: 2351766271,
        c_t_c: true,
        c0rr: true,
        // Base Colors
        bg0: 200,
        br0: 255,
        bc: false,
        sgt: 255,
        gb0: 64,
        gr0: 255,
        cb0: 140,
        cr0: 26,
        // Block Bill
        b_bill: "0,0",
        // Personal Event
        personal_event: "",
        // Block/Wrench
        b_i: 0,
        b_w: 0,
        b_p: 0,
        // Same input
        on: 0,
        note: "",
        // PPS
        p_d1: 0,
        p_d2: false,
        p_d3: false,
        // Time tracking
        ba_i: 0,
        ba_f: 0,
        sd: 0,
        mst: 0,
        la_wo: [],
        // Chosen items
        lw_1: 0,
        lw_2: 1,
        lw_3: 0,
        lw_4: [],
        // Temp
        dnr: 0,
        drtt: 0,
        _drt: 0,
        // GLO
        glo: 0,
        glo_p: [],
        // Level Rewards
        lr: [],
        // Playmods
        playmods: [],
        // B L
        b_l: 1,
        b_lvl: 1,
        // B Raider
        b_ra: 0,
        // Magnetron
        mg: 0,
        // P X/P Y
        p_x: 0,
        p_y: 0,
        // World
        home_world: "",
        last_wrenched: "",
        // Geiger
        geiger: 1,
        // Kit
        kit_level: 0,
        kit_xp: 0,
        Kit: false,
        KitPass_Prize: [],
        // Guild Prize
        last_guild_contri: 0,
        last_rank_guild: 0,
        Legendary_Keys: 0,
        next_guild_event: false,
        participated_personal: false,
        // Guild Event Claims
        row1_items1_claim: false,
        row1_items2_claim: false,
        row1_items3_claim: false,
        row1_items4_claim: false,
        row1_items5_claim: false,
        row1_items6_claim: false,
        row2_items1_claim: false,
        row2_items2_claim: false,
        row2_items3_claim: false,
        row2_items4_claim: false,
        row2_items5_claim: false,
        row2_items6_claim: false,
        row3_items1_claim: false,
        row3_items2_claim: false,
        row3_items3_claim: false,
        row3_items4_claim: false,
        row3_items5_claim: false,
        row3_items6_claim: false,
        row4_items1_claim: false,
        row4_items2_claim: false,
        row4_items3_claim: false,
        row4_items4_claim: false,
        row4_items5_claim: false,
        row4_items6_claim: false,
        claim_limited_clash: false,
        claim_top1: false,
        claim_top2: false,
        claim_top3: false,
        claim_top4: false,
        claim_top5: false,
        claim_top6: false,
        claim_top7: false,
        claim_top8: false,
        claim_top9: false,
        claim_top10: false,
        claim_top11: false,
        claim_top12: false,
        claim_top13: false,
        claim_top14: false,
        claim_top15: false,
        claim_top16: false,
        claim_top17: false,
        claim_top18: false,
        claim_top19: false,
        claim_top20: false,
        // Punch Event
        top_punch_1: false,
        top_punch_2: false,
        top_punch_3: false,
        top_punch_4: false,
        top_punch_5: false,
        // Winter Task Prize
        WinterTask_Prize: [],
        Winter_Branch_Rewards: [],
        Winter_Daily_Time: 0,
        Present_Goblin: 0,
        Already_Tried_Gob: false,
        ability_upgrade_ances: false,
        winter_power: false,
        Bronze_Donatur: false,
        Silver_Donatur: false,
        Gold_Donatur: false,
        Diamond_Donatur: false,
        // Halloween Task Prize
        HalloweenTask_Prize: [],
        // Marvelous Mission
        last_choose_tab: 0,
        claim_myth_1: false,
        claim_myth_2: false,
        claim_myth_3: false,
        claim_myth_4: false,
        claim_myth_5: false,
        claim_myth_6: false,
        claim_seven_seas_1: false,
        claim_seven_seas_2: false,
        claim_seven_seas_3: false,
        claim_seven_seas_4: false,
        claim_seven_seas_5: false,
        claim_seven_seas_6: false,
        // Achievements
        epic_quest_total: 0,
        epicq_stonefish: 0,
        epicq_woolcraft: 0,
        epicq_octopushead: 0,
        epicq_goldenaxe: 0,
        epicq_ddrag: 0,
        epicq_riding: 0,
        epicq_compactdress: 0,
        epicq_dressup: 0,
        epicq_lvl100: 0,
        epicq_plant_wiz: 0,
        epicq_emeraldlock: 0,
        epicq_ghostcharm: 0,
        epicq_teddybear: 0,
        epicq_splice_wm_comet: 0,
        // Account Notes
        Account_Notes: [],
        // Redeem Code
        last_redeem: 0,
        Has_Claim: [],
        r_items: [],
        redeem_code: [],
        Claim_Code: [],
        // Tutorial
        new_player: true,
        // Masterless Starglitterb Quest
        Masterless_Starglitter: 0,
        St_Regen_Time: 0,
        StarglitterTask_Prize: [],
        starglitter_enter: false,
        starglitter_seed: 0,
        starglitter_30mins: 0,
        starglitter_seed2: 0,
        starglitter_combine: 0,
        starglitter_crystal: 0,
        starglitter_points: 0,
        starglitter_email: 0,
        starglitter_surgery: 0,
        starglitter_fish: -1,
        starglitter_break: 0,
        starglitter_place: -1,
        starglitter_trade: 0,
        starglitter_sb: 0,
        starglitter_provider: -1,
        starglitter_provider2: -1,
        starglitter_geiger: -1,
        starglitter_geiger2: -1,
        starglitter_reset_day: now,
        starglitter_reset_week: now + 604800,
        starglitter_reset_month: now + 2592000,
        // Winter Bingo
        Has_WinBingo: false,
        WinterBingo_Prize: {},
        WinterBingo_Task: {
            "0": 0, "1": 0, "2": 0, "3": 0, "4": 0, "5": 0, "6": 0, "7": 0, "8": 0, "9": 0,
            "10": 0, "11": 0, "12": 0, "13": 0, "14": 0, "15": 0, "16": 0, "17": 0, "18": 0, "19": 0,
            "20": 0, "21": 0, "22": 0, "23": 0, "24": 0
        },
        Has_BingoTask: [],
        Has_ClaimBingo: [],
        Has_BingoPrize: [],
        // Net ID
        id: Math.floor(Math.random() * 2000000000),
        // P Status
        p_status: 0,
        // Not Same
        NotSame: false,
        // Type Player
        type_player: 0,
        // W W
        w_w: 0,
        // PG Bank
        pg_bank: 0,
        // Nm/Ds/Fg
        nm: "",
        ds: "",
        fg: "",
        // Flagged
        flagged: 0,
        // In Enter Game
        in_enter_game: false,
        // Isindialog
        isindialog: false,
        // Is In Dialog
        Is_In_Dialog: true,
        // Old Timer
        OldTimer: false,
        // Winter Santa
        WinterSanta: false,
        // Party Animal
        party_animal: 0,
        // Award Winning
        aw_winning: 0,
        // Content C Badge
        ContentCBadge: false,
        // TikTok Badge
        TiktokBadge: false,
        // Of Legend
        OfLegend: false,
        // Doctor
        Doctor: false,
        // Grow4Good
        Grow4Good: false,
        // Mentor
        mentor: false,
        // Owner Server
        Owner_Server: false,
        // Unlimited
        Unlimited: false,
        // God
        God: false,
        // Developer
        Developer: false,
        // Administrator
        Administrator: false,
        // Moderator
        Moderator: false,
        // VIP
        Vip: false,
        // Cheats
        Cheats: false,
        // BOOST
        BOOST: false,
        // SUPER BOOST
        SUPER_BOOST: false,
        // Role Level
        Role_Level: 0,
        // BOOST TIME
        BOOST_TIME: 0,
        // SUPER BOOST TIME
        SUPER_BOOST_TIME: 0,
        // Show Location
        show_location: true,
        // Show Friend Notifications
        show_notifications: true,
        // Has Login
        Has_Login: false,
        // In World Clash
        In_World_Clash: false,
        // Hb
        hb: false,
        // Voucher
        vou: 0,
        // Used Megaphone
        usedmegaphone: 0,
        // Access Offers
        access_offers: {},
        // Hit
        hit1: false,
        // Exit Warn
        exitwarn: 0,
        // Punched
        punched: 0,
        // Track Names
        track_name: "",
        // Legend
        legend: false,
        // IOS Player
        ios_player: false,
        // Last Rated
        last_rated: [],
        // Card XP
        card_xp: 0,
        card_level: 1,
        // Colors
        hair_color: 0xFFFFFFFF,
        eye_drop: 0xFFFFFFFF,
        eye_lenses: 0xFFFFFFFF,
        xenonite: 0,
        // Cape
        ri_1: 2402849791,
        ri_2: 2402849791,
        ri_3: 723421695,
        ri_4: 1059267327,
        ri_5: 19451,
        ri_6: 30,
        ri_7: "147,56,143",
        ri_8: "137,30,43",
        ri_9: "147,56,143",
        ri_10: "34,35,36",
        // Wings
        rw_1: 3356909055,
        rw_2: 4282965247,
        rw_3: 723421695,
        rw_4: 1059267327,
        rw_5: 104912,
        rw_6: 30,
        rw_7: "93,22,200",
        rw_8: "137,30,43",
        rw_9: "220,72,255",
        rw_10: "34,35,63",
        // CSN
        csn: -1,
        // UID
        uid: 0,
        // Is Legend
        is_legend: false,
        // Worlds
        worlds_favorite: [],
        worlds_owned: [],
        // Npc Spam
        NpcSpam: false,
        NpcSpamWear: false,
        NpcIsBought: false,
        NpcSpamAllow: true,
        NpcSpamText: "",
        NpcSpamWorld: "",
        NpcSpamID: 0,
        NpcSpamX: 0,
        NpcSpamY: 0,
        // Game Version
        game_version: "4.2",
        // Device Info
        rid: "",
        deviceVersion: "",
        // Platform ID
        platformid: "",
        // Favorite Items
        favitem: [],
        // Myou
        myou: false,
        // Bedrock/Bio
        b_r: "",
        b_b: "",
        m_b: "",
        // Token
        player_token: "",
        // Recovery Token
        recovery_token: "",
        // IP
        ip: "",
        // Address
        fa_ip: "",
        // Meta
        meta: "",
        // TAC
        tac: 0,
        // 7 Bans
        "7bans": [],
        // Specific items
        "11506": 0,
        "12634": 0,
        "12640": 0,
        "12872": 0,
        "7384": 0,
        // Role Quest
        role_quest: false,
        role_quest_type: "",
        specialization_track: "",
        quest_text: "",
        total_quest_selected: 0,
        quest_required: 0,
        need_required: 0,
        quest_number: 0,
        need_sumbit_req_id: 0,
        need_item_req_id: 0,
        roleIcon: 6,
        roleSkin: 6,
        // Roles Title
        RolesTitle: {
            Farmer: false,
            Builder: false,
            Surgeon: false,
            Fisher: false,
            Chef: false,
            Startopian: false,
        },
        // Wiped
        wipe: false,
        // Intertwined Fate
        Intertwined_Fate: 0,
        Acquaint_Fate: 0,
        Pity: 0,
        Pity_On: false,
        Has_In: true,
        Gacha_History: [],
        // Gacha Type
        gacha_type: "",
        Has_Type: "",
        // SFX
        sfx: 0,
        spr: 0,
        // Cursor
        c_x: 0,
        c_y: 0,
        // D Q Day
        dq_day: 0,
        dd: 0,
        // B T / B S
        b_t: 0,
        b_s: 0,
        // RR
        rr_: Math.floor(Math.random() * 6) + 1,
        rr_used: 0,
        // Last Infected
        last_infected: 0,
        // New Pass
        new_pass: false,
        // Auth
        auth_: true,
        // Hider/Backwards/Seeker
        hider: false,
        backwards: false,
        seeker: false,
        // Game Event
        participated: 0,
        lwiz_quest: 0,
        lwiz_step: 1,
        lwiz_notification: 0,
        // Legendary Quest
        legendary_quest: [],
        set: [[]],
        // World Security
        worldSecurity: {
            loadAssets: false,
        },
        // Temporary Vault
        temporary_vault: "",
        // DName
        d_name: "",
        // Pretext/Fixtext/Postext/Scantext
        pretext: "",
        fixtext: "",
        postext: "",
        scantext: "",
        tooltext: "The patient is prepped for surgery.",
        endtext: "",
        // Wolf World
        wolf_world: "",
        // Chat Prefix
        chat_prefix: "",
        // Ban Reason
        ban_reason: "",
        // Last Home World
        last_home_world: "",
        // TT/CC Badge
        ttBadge: false,
        ccBadge: false,
        // Verified
        is_verified: false,
        // Mini You
        mini_you: false,
        // No Body/Hands
        no_body: false,
        no_hands: false,
        // Is Flagged
        isFlagged: false,
        // Has Reads
        Has_Reads_: false,
        // Unlock Card License
        unlock_card_license: false,
        // Magnetron
        magnetron_id: 0,
        magnetron_x: 0,
        magnetron_y: 0,
        // Save Time
        save_time: 0,
        // Ghc
        ghc: false,
        // Spawn Position
        exchangeX: 745,
        exchangeY: 1538,
        // Last Sew
        lastsew: 0,
        sewtype: "",
        sewunlocked: 0,
        totalsew: 0,
        sew1: "",
        sew2: "",
        sew3: "",
        // Last Name Item
        last_name_item: "",
        last_price_item: 0,
        last_id_item: 0,
        // NPC
        last_netid: 0,
        isNpcPromotionCalling: false,
        isNpcTipsCall: false,
        isNpcBfg: false,
        isNpcWelcomeLoad: false,
        isNpcTrading: false,
        // Streamer
        livestream: false,
        // Arena Mode
        ArenaMode: false,
        referee: false,
        // Dr. Desctruto
        DrDes: false,
        Health_DrDes: 100,
        // Proxy
        proxy: {
            reme: false,
            roulette: false,
            fastspin: false,
        },
        // Address
        AddressHasTrue: false,
        AddressName: "",
        // Surgery Items
        sm1: 0,
        sm2: 0,
        sm3: [],
        su1: 0,
        su2: 0,
        su3: 0,
        // Surgery
        surgery_type: -1,
        started_type: 0,
        mercy: 0,
        drtitle: 0,
        drlegend: 0,
        drt: 0,
        lvl125: 0,
        donor: 0,
        master: 0,
        tgiv: 0,
        santa: 0,
        gp_bronze: 0,
        gp_silver: 0,
        gp_gold: 0,
        // Surge Display
        surged_person: "",
        surged_display: "",
        surgery_name: "",
        // Surgery Started
        surgery_started: false,
        hospital_bed: false,
        antibs: false,
        // Surgery Skills
        spongUsed: 0,
        scalpUsed: 0,
        stitcUsed: 0,
        antibUsed: 0,
        antisUsed: 0,
        ultraUsed: 0,
        labkiUsed: 0,
        anestUsed: 0,
        defibUsed: 0,
        splinUsed: 0,
        pinsUsed: 0,
        clampUsed: 0,
        transUsed: 0,
        su_8552_1: 0,
        su_8552_2: 0,
        su_8552_3: 0,
        // Pulse/Site/Sleep/Dirt/Broken/Shattered/Incisions/Bleeding/Incneeded/Heart
        pulse: 40,
        site: 0,
        sleep: 0,
        dirt: 0,
        broken: 0,
        shattered: 0,
        incisions: 0,
        bleeding: 0,
        incneeded: 0,
        heart: 0,
        // Update/S
        update: true,
        s: true,
        // Fa2
        fa2: 0,
        // Spotlight
        spotlight: false,
        // Wings/Mask
        minokawa_wings: 0,
        panda_spirit: 0,
        mask_dragon: 0,
        growformer: 0,
        // Seeker/Hider
        won_seeker: 0,
        won_hider: 0,
        // Emoji
        emoji_gg: false,
        // Growtoken Worlds
        growtoken_worlds: [],
        // New Version
        new_version: false,
        // WLS Participated
        wls_participated: false,
        // Received Balloon Warz
        received_balloon_warz: false,
        // Last msg
        lastmsg: "",
        lastmsgworld: "",
        // Black Color
        black_color: false,
        // Last Used Block
        last_used_block: 0,
        // Search Page
        search_page: 20,
        // Sounded
        sounded: false,
        // Labworked/Fixed/Fixable/Flu
        labworked: false,
        fixed: false,
        fixable: false,
        flu: false,
        // Temp
        temp: 98.6,
        fever: 0.0,
        // Available Surg Items
        available_surg_items: [],
        // Pet
        active_bluename: false,
        active_1hit: false,
        pet_ClothesUpdated: false,
        hidden_pets_name: false,
        master_pet: false,
        show_pets: false,
        Pets_Not: false,
        Pets_Not2: false,
        Pets_Not3: false,
        Pets_Dead: false,
        // Balloon
        balloon_prize: false,
        balloon_faction: Math.floor(Math.random() * 3) + 1,
        balloon_hit: 0,
        hit_by: 0,
        balloon_donated: 0,
        balloon_score: 0,
        // Fruit
        fruit_1: 0,
        fruit_2: 0,
        fruit_3: 0,
        fruit_1_c: 0,
        fruit_2_c: 0,
        fruit_3_c: 0,
        // Cheater
        disable_cheater: 0,
        cheater_: 0,
        cheater_settings: 0,
        // Support
        support101_: 0,
        // Logger
        logger: false,
        // Last wrench
        lastwrenchx: 0,
        lastwrenchy: 0,
        lastwrenchb: 0,
        // Spray
        spray_x: 0,
        spray_y: 0,
        // PPS
        pps: 0,
        pps24: 0,
        punch_count: 0,
        // Fun Time
        FunTimeRewards: 0,
        // Easter Egg
        egg_carton: 0,
        // Magnet
        Magnet_Item: 0,
        // Pearls
        pearl: 0,
        // Rubble
        rubble: 0,
        // Recycle
        received_recycle_prize: false,
        // Bot
        automatic_bot: 0,
        // Collection
        collect_allowed: false,
        collect_total: 0,
        onetimecollect: false,
        // Item2
        load_item2: false,
        // Transmute
        trans: [],
        transmuted: "",
        // Time Dilation
        TimeDilation: 30,
        _TimeDilation: 30,
        // Blocked Items
        blocked_items: [],
        // Transmute Items
        transmute_item1: 0,
        transmute_item2: 0,
        remove_transmute: 0,
        // Mod Settings
        npc_summon: false,
        effworld_: false,
        x_npc: 0,
        y_npc: 0,
        npc_netID: 0,
        effworld: 0,
        cheat_bot_spam: 0,
        cheat_pull: 0,
        cheat_qq: 0,
        cheat_reme: 0,
        cheat_kick: 0,
        cheat_ban: 0,
        cheat_detect: 0,
        cheat_unacc: 0,
        cheat_hideother: 0,
        cheat_hidechat: 0,
        cheat_spam: 0,
        Cheat_Spam_Delay: 1,
        Cheat_Last_Spam: 0,
        Cheat_Spam_Text: "",
        npc_text: "",
        npc_name: "",
        npc_world: "",
        // Winter
        winter_token: 0,
        spring_token: 0,
        summer_token: 0,
        // Last Personal/Rank
        last_personal_contri: 0,
        last_rank_per: 0,
        // P_7
        p_7: 0,
        // BTP
        btp: [[0, 0, 0, 1], [0, 0, 0, 0]],
        // A S
        a_s: 2,
        // T S
        t_s: 2,
        // Spr 2/3
        spr2: 6,
        spr3: 6,
        // SKL
        skl: 0,
        // Mer
        mer: 0,
        // Fire
        fire: 0,
        // IG
        ig: [],
        // Bank History
        Bank_History: [],
        // Used Vip Door
        Used_VipDoor: [],
        // Pending Friends
        pending_friends: [],
        // Last Friends Selection
        last_friends_selection: [],
        // Trade Items
        trade_items: [],
        trade_history: [],
        // Net ID
        netID: 0,
        last_netID: 0,
        // Trading With
        trading_with: -1,
        // Pos X / Pos Y
        PosX: 0,
        PosY: 0,
        // State Player
        state_player: 0,
        // Banned At
        banned_at: "",
    };
}
/**
 * Save player data to JSON file
 */
function savePlayerData(growId, playerData) {
    try {
        const dbPath = path.join(process.cwd(), '..', 'database', 'players');
        // Ensure database directory exists
        if (!fs.existsSync(dbPath)) {
            fs.mkdirSync(dbPath, { recursive: true });
        }
        const filePath = path.join(dbPath, `${growId}_.json`);
        fs.writeFileSync(filePath, JSON.stringify(playerData, null, 2));
        return true;
    }
    catch (error) {
        console.error(`[ERROR] Failed to save player data for ${growId}:`, error);
        return false;
    }
}
/**
 * Load player data from JSON file
 */
function loadPlayerData(growId) {
    try {
        const dbPath = path.join(process.cwd(), '..', 'database', 'players');
        const filePath = path.join(dbPath, `${growId}_.json`);
        if (fs.existsSync(filePath)) {
            const data = fs.readFileSync(filePath, 'utf-8');
            return JSON.parse(data);
        }
        return null;
    }
    catch (error) {
        console.error(`[ERROR] Failed to load player data for ${growId}:`, error);
        return null;
    }
}
/**
 * @note login.php endpoint - handles Growtopia client login requests
 * Supports both /login.php and /growtopia/login.php
 */
app.all('/login.php', async (req, res) => {
    try {
        const formData = req.body;
        const growId = formData.tankIDName || formData.growId || formData.name || '';
        const password = formData.tankIDPass || formData.password || formData.pass || '';
        console.log(`[LOGIN] Login request for: ${growId}`);
        if (!growId || !password) {
            res.setHeader('Content-Type', 'text/plain');
            res.status(400).send('error|Invalid login credentials');
            return;
        }
        // Check if player exists
        const existingPlayer = loadPlayerData(growId);
        if (existingPlayer) {
            // Verify password
            const storedPassword = existingPlayer.pass;
            if (storedPassword !== password) {
                res.setHeader('Content-Type', 'text/plain');
                res.status(401).send('error|Invalid password');
                return;
            }
            // Update last online time
            existingPlayer.lo = new Date().toLocaleString();
            existingPlayer.Has_Login = true;
            savePlayerData(growId, existingPlayer);
            // Return success with player data
            res.setHeader('Content-Type', 'text/plain');
            res.send(`tankIDName|${growId}\ntankIDPass|${password}\ngrowid|true\n`);
        }
        else {
            // Create new player
            console.log(`[LOGIN] Creating new player: ${growId}`);
            const newPlayer = generateDefaultPlayerData(growId, password);
            newPlayer.lo = new Date().toLocaleString();
            newPlayer.Has_Login = true;
            if (savePlayerData(growId, newPlayer)) {
                res.setHeader('Content-Type', 'text/plain');
                res.send(`tankIDName|${growId}\ntankIDPass|${password}\ngrowid|true\n`);
            }
            else {
                res.setHeader('Content-Type', 'text/plain');
                res.status(500).send('error|Failed to create account');
            }
        }
    }
    catch (error) {
        console.error(`[ERROR] Login failed:`, error);
        res.setHeader('Content-Type', 'text/plain');
        res.status(500).send('error|Internal server error');
    }
});
/**
 * @note Alternative login endpoint
 */
app.all('/growtopia/login.php', async (req, res) => {
    // Redirect to main login handler
    return app._router.handle(req, res, () => {
        req.url = '/login.php';
        app._router.handle(req, res);
    });
});
/**
 * @note server_data.php endpoint - returns server configuration for Growtopia client
 */
app.all('/server_data.php', async (req, res) => {
    try {
        const serverConfig = {
            server_address: "127.0.0.1",
            server_port: 17091,
            login_url: "http://localhost:3000",
            login_port: 80,
            protocol: 4,
            game_version: "4.2",
            master_server_address: "localhost",
            master_server_port: 6894,
            resource_url: "https://static.growtopiagame.com/",
            resource_cache_url: "https://cache.growtopiagame.com/",
            news_url: "https://growtopiagame.com/news",
            iplogger: "",
            banned_at: "",
            country: "US",
        };
        res.setHeader('Content-Type', 'application/json');
        res.json(serverConfig);
    }
    catch (error) {
        console.error(`[ERROR] Server data request failed:`, error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
/**
 * @note dashboard endpoint - serves login HTML page with client data
 */
app.all('/player/login/dashboard', async (req, res) => {
    const tData = {};
    // @note handle empty body or missing data
    const body = req.body;
    if (body && typeof body === 'object' && Object.keys(body).length > 0) {
        try {
            const bodyStr = JSON.stringify(body);
            const parts = bodyStr.split('"');
            if (parts.length > 1) {
                const uData = parts[1].split('\n');
                for (let i = 0; i < uData.length - 1; i++) {
                    const d = uData[i].split('|');
                    if (d.length === 2) {
                        tData[d[0]] = d[1];
                    }
                }
            }
        }
        catch (why) {
            console.log(`[ERROR]: ${why}`);
        }
    }
    // @note convert tData object to base64 string
    const tDataBase64 = Buffer.from(JSON.stringify(tData)).toString('base64');
    // @note read dashboard template and replace placeholder
    const templatePath = path.join(process.cwd(), 'template', 'dashboard.html');
    const templateContent = fs.readFileSync(templatePath, 'utf-8');
    const htmlContent = templateContent.replace('{{ data }}', tDataBase64);
    res.setHeader('Content-Type', 'text/html');
    res.send(htmlContent);
});
/**
 * @note validate login endpoint - validates GrowID credentials
 */
app.all('/player/growid/login/validate', async (req, res) => {
    try {
        const formData = req.body;
        const _token = formData._token;
        const growId = formData.growId;
        const password = formData.password;
        const token = Buffer.from(`_token=${_token}&growId=${growId}&password=${password}&reg=0`).toString('base64');
        res.setHeader('Content-Type', 'text/html');
        res.json({
            status: 'success',
            message: 'Account Validated.',
            token,
            url: '',
            accountType: 'growtopia',
        });
    }
    catch (error) {
        console.log(`[ERROR]: ${error}`);
        res.status(500).json({
            status: 'error',
            message: 'Internal Server Error',
        });
    }
});
/**
 * @note first checktoken endpoint - redirects using 307 to preserve data
 */
app.all('/player/growid/checktoken', async (req, res) => {
    return res.redirect(307, '/player/growid/validate/checktoken');
});
/**
 * @note second checktoken endpoint - validates token and returns updated token
 */
app.all('/player/growid/validate/checktoken', async (req, res) => {
    try {
        // @note handle both { data: { ... } } and { refreshToken, clientData } formats
        const body = req.body;
        const refreshToken = 'data' in body ? body.data?.refreshToken : body.refreshToken;
        const clientData = 'data' in body ? body.data?.clientData : body.clientData;
        if (!refreshToken || !clientData) {
            res.status(400).json({
                status: 'error',
                message: 'Missing refreshToken or clientData',
            });
            return;
        }
        let decodeRefreshToken = Buffer.from(refreshToken, 'base64').toString('utf-8');
        const token = Buffer.from(decodeRefreshToken.replace(/(_token=)[^&]*/, `$1${Buffer.from(clientData).toString('base64')}`)).toString('base64');
        res.send(`{"status":"success","message":"Token is valid.","token":"${token}","url":"","accountType":"growtopia"}`);
    }
    catch (error) {
        console.log(`[ERROR]: ${error}`);
        res.status(500).json({
            status: 'error',
            message: 'Internal Server Error',
        });
    }
});
/**
 * @note Player API endpoint - get player data
 */
app.all('/api/player/:growId', async (req, res) => {
    try {
        const growId = req.params.growId;
        const playerData = loadPlayerData(growId);
        if (playerData) {
            res.json({ status: 'success', data: playerData });
        }
        else {
            res.status(404).json({ status: 'error', message: 'Player not found' });
        }
    }
    catch (error) {
        console.error(`[ERROR] Get player failed:`, error);
        res.status(500).json({ status: 'error', message: 'Internal server error' });
    }
});
app.listen(PORT, () => {
    console.log(`[SERVER] Running on http://localhost:${PORT}`);
    console.log(`[SERVER] Login endpoint: http://localhost:${PORT}/login.php`);
    console.log(`[SERVER] Server data: http://localhost:${PORT}/server_data.php`);
});
export default app;
