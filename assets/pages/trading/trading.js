const isPageInPortuguese = getCurrentPageLanguageCode() == LanguageEnum.PortugueseBR;

const basePath = isPageInPortuguese ? './' : '../';
const tradeAppImgBasePath = basePath + 'assets/pages/trading/img/';

const ItemsEnum = {
    // 🍞 Food
    Walnuts: 1,
    Chestnuts: 2,
    Peanuts: 3,
    Hazelnuts: 4,
    Raisins: 5,
    Lemon: 6,
    Apple: 7,
    Egg: 8,
    Toast: 9,
    Kashk: 10,
    Pemmican: 11,
    SmokedFish: 12,
    SmokedMeat: 13,
    Coffee: 14,
    Tan: 15,

    // 💍 Valuables
    PocketWatch: 16,
    Ring: 17,
    Bracelet: 18,
    Charm: 19,

    // 🔫 Weapons and ammo
    Lockpick: 20,
    Knife: 21,
    Revolver: 22,
    Rifle: 23,
    RevolverAmmo: 24,
    RifleAmmo: 25,
    ShotgunAmmo: 26,

    // 💊 Medicine
    Bandage: 27,
    Tourniquet: 28,
    ImmunityBoosters: 29,
    Morphine: 30,
    Painkiller: 31,
    Shmowder: 32,
    Tincture: 33,
    TincturePlus: 34,
    AnyTincture: 35,
    Antibiotic: 36,
    AntibioticPlus: 37,
    HomemadeAntibiotic: 38,
    Ferromycinium: 39,
    FerromyciniumPlus: 40,
    Monomycinium: 41,
    Neomycinium: 42,
    NeomyciniumPlus: 43,

    // 📦 Misc
    Beetle: 44,
    Chalk: 45,
    Button: 46,
    Marbles: 47,
    ScrapName: 48,
    Package: 49,
    Fingernail: 50,
    Needle: 51,
    Thread: 52,
    Thimble: 53,
    Spindle: 54,
    SafetyPin: 55,
    FishingHooks: 56,
    Scissors: 57,
    Razor: 58,
    Tweezers: 59,
    Grindstone: 60,
    Chisel: 61,
    Spring: 62,
    MetalScrap: 63,
    Match: 64,
    Candle: 65,
    Soap: 66,
    Bell: 67,
    WaterBottle: 68
};

const AudioTypesEnum = {
    AddItem: 1,
    RemoveItem: 2,
    Reset: 3
};

const NPCTypesEnum = {
    Kid: 1,
    Adult: 2,
    Infected: 3
};

const PersonaEnum = {
    // 🧒 Kids
    ShmowdersGirl: 1,
    Junior: 2,
    SuspendersBoy: 3,
    PopularBoy: 4,
    PigtailsGirl: 5,
    SteppeGirl: 6,

    // 🧑 Adults
    Drunk: 7,
    Guard: 8,
    SteppeMan: 9,
    SteppeWoman: 10,
    HerbBride: 11,
    HumbleWoman: 12,
    CommonMan: 13,
    StylishWoman: 14,
    StylishMan: 15,
    ClassyWoman: 16,

    // 🤒 Infected
    InfectedDrunk: 17,
    InfectedSteppeMan: 18,
    InfectedSteppeWoman: 19,
    InfectedHumbleWoman: 20,
    InfectedCommonMan: 21,
    InfectedStylishWoman: 22,
    InfectedStylishMan: 23,
    InfectedClassyWoman: 24
};

const NPCItemRelationshipTypeEnum = {
    MayHave: 1,
    Wants: 2
};

const itemList = (function () {
    const itemImgBasePath = basePath + 'assets/shared/img/items/';

    return [
        // 🍞 Food
        { type: ItemsEnum.Walnuts, nameEn: 'Walnuts', namePtBr: 'Três Nozes', imgPath: itemImgBasePath + 'walnuts.jpg' },
        { type: ItemsEnum.Chestnuts, nameEn: 'Chestnuts', namePtBr: 'Castanhas', imgPath: itemImgBasePath + 'chestnuts.jpg' },
        { type: ItemsEnum.Peanuts, nameEn: 'Peanuts', namePtBr: 'Nozes Amarelas', imgPath: itemImgBasePath + 'peanuts.jpg' },
        { type: ItemsEnum.Hazelnuts, nameEn: 'Hazelnuts', namePtBr: 'Avelãs', imgPath: itemImgBasePath + 'hazelnuts.jpg' },
        { type: ItemsEnum.Raisins, nameEn: 'Raisins', namePtBr: 'Passas', imgPath: itemImgBasePath + 'raisins.jpg' },
        { type: ItemsEnum.Lemon, nameEn: 'Lemon', namePtBr: 'Limão', imgPath: itemImgBasePath + 'lemon.jpg' },
        { type: ItemsEnum.Apple, nameEn: 'Apple', namePtBr: 'Maça', imgPath: itemImgBasePath + 'apple.jpg' },
        { type: ItemsEnum.Egg, nameEn: 'Egg', namePtBr: 'Ovo', imgPath: itemImgBasePath + 'egg.jpg' },
        { type: ItemsEnum.Toast, nameEn: 'Toast', namePtBr: 'Torrada', imgPath: itemImgBasePath + 'toast.jpg' },
        { type: ItemsEnum.Kashk, nameEn: 'Kashk', namePtBr: 'Qurut', imgPath: itemImgBasePath + 'qurut.jpg' },
        { type: ItemsEnum.Pemmican, nameEn: 'Pemmican', namePtBr: 'Pemmican', imgPath: itemImgBasePath + 'pemmican.jpg' },
        { type: ItemsEnum.SmokedFish, nameEn: 'Smoked Fish', namePtBr: 'Peixe Defumado', imgPath: itemImgBasePath + 'smoked-fish.jpg' },
        { type: ItemsEnum.SmokedMeat, nameEn: 'Smoked Meat', namePtBr: 'Carne Defumada', imgPath: itemImgBasePath + 'smoked-meat.jpg' },
        { type: ItemsEnum.Coffee, nameEn: 'Coffee', namePtBr: 'Café', imgPath: itemImgBasePath + 'coffee.jpg' },
        { type: ItemsEnum.Tan, nameEn: 'Tan', namePtBr: 'Ayran', imgPath: itemImgBasePath + 'ayran.jpg' },

        // 💍 Valuables
        { type: ItemsEnum.PocketWatch, nameEn: 'Pocket Watch', namePtBr: 'Relógio de Bolso', imgPath: itemImgBasePath + 'pocket-watch.jpg' },
        { type: ItemsEnum.Ring, nameEn: 'Ring', namePtBr: 'Anel', imgPath: itemImgBasePath + 'ring.jpg' },
        { type: ItemsEnum.Bracelet, nameEn: 'Bracelet', namePtBr: 'Bracelete', imgPath: itemImgBasePath + 'bracelet.jpg' },
        { type: ItemsEnum.Charm, nameEn: 'Charm', namePtBr: 'Talismã', imgPath: itemImgBasePath + 'charm.jpg' },

        // 🔫 Weapons and ammo
        { type: ItemsEnum.Lockpick, nameEn: 'Lockpick', namePtBr: 'Gazua', imgPath: itemImgBasePath + 'lockpick.jpg' },
        { type: ItemsEnum.Knife, nameEn: 'Knife', namePtBr: 'Faca', imgPath: itemImgBasePath + 'knife.jpg' },
        { type: ItemsEnum.Revolver, nameEn: 'Revolver', namePtBr: 'Revólver', imgPath: itemImgBasePath + 'revolver.jpg' },
        { type: ItemsEnum.Rifle, nameEn: 'Rifle', namePtBr: 'Rifle', imgPath: itemImgBasePath + 'rifle.jpg' },
        { type: ItemsEnum.RevolverAmmo, nameEn: 'Revolver Ammo', namePtBr: 'Munição Revólver', imgPath: itemImgBasePath + 'revolver-ammo.jpg' },
        { type: ItemsEnum.RifleAmmo, nameEn: 'Rifle Ammo', namePtBr: 'Munição Rifle', imgPath: itemImgBasePath + 'rifle-ammo.jpg' },
        { type: ItemsEnum.ShotgunAmmo, nameEn: 'Shotgun Ammo', namePtBr: 'Munição Escopeta', imgPath: itemImgBasePath + 'shotgun-ammo.jpg' },

        // 💊 Medicine
        { type: ItemsEnum.Bandage, nameEn: 'Bandage', namePtBr: 'Bandagem', imgPath: itemImgBasePath + 'bandage.jpg' },
        { type: ItemsEnum.Tourniquet, nameEn: 'Tourniquet', namePtBr: 'Garrote', imgPath: itemImgBasePath + 'tourniquet.jpg' },
        { type: ItemsEnum.ImmunityBoosters, nameEn: 'Immunity Boosters', namePtBr: 'Reforço de Imunidade', imgPath: itemImgBasePath + 'immunity-boosters.jpg' },
        { type: ItemsEnum.Morphine, nameEn: 'Morphine', namePtBr: 'Morfina', imgPath: itemImgBasePath + 'morphine.jpg' },
        { type: ItemsEnum.Painkiller, nameEn: 'Painkiller', namePtBr: 'Analgésico Caseiro', imgPath: itemImgBasePath + 'homemade-painkiller.jpg' },
        { type: ItemsEnum.Shmowder, nameEn: 'Shmowder', namePtBr: 'Podinzin', imgPath: itemImgBasePath + 'shmowder.jpg' },
        { type: ItemsEnum.Tincture, nameEn: 'Tincture', namePtBr: 'Infusão', imgPath: itemImgBasePath + 'tincture.jpg' },
        { type: ItemsEnum.TincturePlus, nameEn: 'Tincture (+)', namePtBr: 'Infusão (+)', imgPath: itemImgBasePath + 'tincture-plus.jpg' },
        { type: ItemsEnum.AnyTincture, nameEn: 'Any Tincture', namePtBr: 'Infusão Qualquer', imgPath: itemImgBasePath + 'any-tincture.jpg' },
        { type: ItemsEnum.Antibiotic, nameEn: 'Antibiotic', namePtBr: 'Antibiótico', imgPath: itemImgBasePath + 'antibiotic.jpg' },
        { type: ItemsEnum.AntibioticPlus, nameEn: 'Antibiotic (+)', namePtBr: 'Antibiótico (+)', imgPath: itemImgBasePath + 'antibiotic-plus.jpg' },
        { type: ItemsEnum.HomemadeAntibiotic, nameEn: 'Homemade Antibiotic', namePtBr: 'Antibiótico Caseiro', imgPath: itemImgBasePath + 'homemade-antibiotic.jpg' },
        { type: ItemsEnum.Ferromycinium, nameEn: 'Ferromycinium', namePtBr: 'Ferromycinium', imgPath: itemImgBasePath + 'ferromycinium.jpg' },
        { type: ItemsEnum.FerromyciniumPlus, nameEn: 'Ferromycinium (+)', namePtBr: 'Ferromycinium (+)', imgPath: itemImgBasePath + 'ferromycinium-plus.jpg' },
        { type: ItemsEnum.Monomycinium, nameEn: 'Monomycinium', namePtBr: 'Monomycinium', imgPath: itemImgBasePath + 'monomycinium.jpg' },
        { type: ItemsEnum.Neomycinium, nameEn: 'Neomycinium', namePtBr: 'Neomycinium', imgPath: itemImgBasePath + 'neomycinium.jpg' },
        { type: ItemsEnum.NeomyciniumPlus, nameEn: 'Neomycinium (+)', namePtBr: 'Neomycinium (+)', imgPath: itemImgBasePath + 'neomycinium-plus.jpg' },

        // 📦 Misc
        { type: ItemsEnum.Beetle, nameEn: 'Beetle', namePtBr: 'Besouro', imgPath: itemImgBasePath + 'beetle.jpg' },
        { type: ItemsEnum.Chalk, nameEn: 'Chalk', namePtBr: 'Giz', imgPath: itemImgBasePath + 'chalk.jpg' },
        { type: ItemsEnum.Button, nameEn: 'Button', namePtBr: 'Botão', imgPath: itemImgBasePath + 'button.jpg' },
        { type: ItemsEnum.Marbles, nameEn: 'Marbles', namePtBr: 'Bolas de Gude', imgPath: itemImgBasePath + 'marbles.jpg' },
        { type: ItemsEnum.ScrapName, nameEn: 'Scrap Name', namePtBr: 'Nome em Rascunho', imgPath: itemImgBasePath + 'scrap-name.jpg' },
        { type: ItemsEnum.Package, nameEn: 'Package', namePtBr: 'Embrulho', imgPath: itemImgBasePath + 'package.jpg' },
        { type: ItemsEnum.Fingernail, nameEn: 'Fingernail', namePtBr: 'Unha', imgPath: itemImgBasePath + 'fingernail.jpg' },
        { type: ItemsEnum.Needle, nameEn: 'Needle', namePtBr: 'Agulha', imgPath: itemImgBasePath + 'needle.jpg' },
        { type: ItemsEnum.Thread, nameEn: 'Thread', namePtBr: 'Fios', imgPath: itemImgBasePath + 'thread.jpg' },
        { type: ItemsEnum.Thimble, nameEn: 'Thimble', namePtBr: 'Dedal', imgPath: itemImgBasePath + 'thimble.jpg' },
        { type: ItemsEnum.Spindle, nameEn: 'Spindle', namePtBr: 'Fuso de Fiar', imgPath: itemImgBasePath + 'spindle.jpg' },
        { type: ItemsEnum.SafetyPin, nameEn: 'Safety Pin', namePtBr: 'Alfinete', imgPath: itemImgBasePath + 'safety-pin.jpg' },
        { type: ItemsEnum.FishingHooks, nameEn: 'Fishing Hooks', namePtBr: 'Anzóis de Pesca', imgPath: itemImgBasePath + 'fishing-hooks.jpg' },
        { type: ItemsEnum.Scissors, nameEn: 'Scissors', namePtBr: 'Tesoura', imgPath: itemImgBasePath + 'scissors.jpg' },
        { type: ItemsEnum.Razor, nameEn: 'Razor', namePtBr: 'Navalha', imgPath: itemImgBasePath + 'razor.jpg' },
        { type: ItemsEnum.Tweezers, nameEn: 'Tweezers', namePtBr: 'Pinça', imgPath: itemImgBasePath + 'tweezers.jpg' },
        { type: ItemsEnum.Grindstone, nameEn: 'Grindstone', namePtBr: 'Pedra de Amolar', imgPath: itemImgBasePath + 'grindstone.jpg' },
        { type: ItemsEnum.Chisel, nameEn: 'Chisel', namePtBr: 'Formão', imgPath: itemImgBasePath + 'chisel.jpg' },
        { type: ItemsEnum.Spring, nameEn: 'Spring', namePtBr: 'Mola', imgPath: itemImgBasePath + 'spring.jpg' },
        { type: ItemsEnum.MetalScrap, nameEn: 'Metal Scrap', namePtBr: 'Sucata Metálica', imgPath: itemImgBasePath + 'metal-scrap.jpg' },
        { type: ItemsEnum.Match, nameEn: 'Match', namePtBr: 'Palito de Fósforo', imgPath: itemImgBasePath + 'match.jpg' },
        { type: ItemsEnum.Candle, nameEn: 'Candle', namePtBr: 'Vela', imgPath: itemImgBasePath + 'candle.jpg' },
        { type: ItemsEnum.Soap, nameEn: 'Soap', namePtBr: 'Sabão', imgPath: itemImgBasePath + 'soap.jpg' },
        { type: ItemsEnum.Bell, nameEn: 'Bell', namePtBr: 'Sino', imgPath: itemImgBasePath + 'bell.jpg' },
        { type: ItemsEnum.WaterBottle, nameEn: 'Water Bottle', namePtBr: 'Garrafa de Água', imgPath: itemImgBasePath + 'water-bottle.jpg' }
    ];
})();

const audioList = (function () {
    const audioBasePath = basePath + 'assets/pages/trading/audio/';

    return [
        { type: AudioTypesEnum.AddItem, filePath: audioBasePath + 'add-item-1.mp3' },
        { type: AudioTypesEnum.AddItem, filePath: audioBasePath + 'add-item-2.mp3' },
        { type: AudioTypesEnum.AddItem, filePath: audioBasePath + 'add-item-3.mp3' },
        { type: AudioTypesEnum.AddItem, filePath: audioBasePath + 'add-item-4.mp3' },
        { type: AudioTypesEnum.AddItem, filePath: audioBasePath + 'add-item-5.mp3' },
        { type: AudioTypesEnum.RemoveItem, filePath: audioBasePath + 'remove-item-1.mp3' },
        { type: AudioTypesEnum.RemoveItem, filePath: audioBasePath + 'remove-item-2.mp3' },
        { type: AudioTypesEnum.RemoveItem, filePath: audioBasePath + 'remove-item-3.mp3' },
        { type: AudioTypesEnum.Reset, filePath: audioBasePath + 'trash.mp3' }
    ];
})();

function getNPCItem(itemType, itemValue, itemMaxValue) {
    const hasRangeValue = itemMaxValue !== undefined;

    const itemData = itemList.filter(
        function (item) {
            return item.type === itemType
        }
    )[0];

    return {
        type: itemType,
        value:
            // If it has a range value, it uses the max value when updating the trade counter
            hasRangeValue
                ? itemMaxValue
                : itemValue,
        displayName:
            isPageInPortuguese
                ? itemData.namePtBr
                : itemData.nameEn,
        displayValue:
            hasRangeValue
                ? itemValue + '-' + itemMaxValue
                : itemValue.toString(),
        imgPath: itemData.imgPath
    }
}

// Declared this way to keep the NPC list cleaner
const Items = {
    // 🍞 Food
    Walnuts: function (value, maxValue) { return getNPCItem(ItemsEnum.Walnuts, value, maxValue); },
    Chestnuts: function (value, maxValue) { return getNPCItem(ItemsEnum.Chestnuts, value, maxValue); },
    Peanuts: function (value, maxValue) { return getNPCItem(ItemsEnum.Peanuts, value, maxValue); },
    Hazelnuts: function (value, maxValue) { return getNPCItem(ItemsEnum.Hazelnuts, value, maxValue); },
    Raisins: function (value, maxValue) { return getNPCItem(ItemsEnum.Raisins, value, maxValue); },
    Lemon: function (value, maxValue) { return getNPCItem(ItemsEnum.Lemon, value, maxValue); },
    Apple: function (value, maxValue) { return getNPCItem(ItemsEnum.Apple, value, maxValue); },
    Egg: function (value, maxValue) { return getNPCItem(ItemsEnum.Egg, value, maxValue); },
    Toast: function (value, maxValue) { return getNPCItem(ItemsEnum.Toast, value, maxValue); },
    Kashk: function (value, maxValue) { return getNPCItem(ItemsEnum.Kashk, value, maxValue); },
    Pemmican: function (value, maxValue) { return getNPCItem(ItemsEnum.Pemmican, value, maxValue); },
    SmokedFish: function (value, maxValue) { return getNPCItem(ItemsEnum.SmokedFish, value, maxValue); },
    SmokedMeat: function (value, maxValue) { return getNPCItem(ItemsEnum.SmokedMeat, value, maxValue); },
    Coffee: function (value, maxValue) { return getNPCItem(ItemsEnum.Coffee, value, maxValue); },
    Tan: function (value, maxValue) { return getNPCItem(ItemsEnum.Tan, value, maxValue); },

    // 💍 Valuables
    PocketWatch: function (value, maxValue) { return getNPCItem(ItemsEnum.PocketWatch, value, maxValue); },
    Ring: function (value, maxValue) { return getNPCItem(ItemsEnum.Ring, value, maxValue); },
    Bracelet: function (value, maxValue) { return getNPCItem(ItemsEnum.Bracelet, value, maxValue); },
    Charm: function (value, maxValue) { return getNPCItem(ItemsEnum.Charm, value, maxValue); },

    // 🔫 Weapons and ammo
    Lockpick: function (value, maxValue) { return getNPCItem(ItemsEnum.Lockpick, value, maxValue); },
    Knife: function (value, maxValue) { return getNPCItem(ItemsEnum.Knife, value, maxValue); },
    Revolver: function (value, maxValue) { return getNPCItem(ItemsEnum.Revolver, value, maxValue); },
    Rifle: function (value, maxValue) { return getNPCItem(ItemsEnum.Rifle, value, maxValue); },
    RevolverAmmo: function (value, maxValue) { return getNPCItem(ItemsEnum.RevolverAmmo, value, maxValue); },
    RifleAmmo: function (value, maxValue) { return getNPCItem(ItemsEnum.RifleAmmo, value, maxValue); },
    ShotgunAmmo: function (value, maxValue) { return getNPCItem(ItemsEnum.ShotgunAmmo, value, maxValue); },

    // 💊 Medicine
    Bandage: function (value, maxValue) { return getNPCItem(ItemsEnum.Bandage, value, maxValue); },
    Tourniquet: function (value, maxValue) { return getNPCItem(ItemsEnum.Tourniquet, value, maxValue); },
    ImmunityBoosters: function (value, maxValue) { return getNPCItem(ItemsEnum.ImmunityBoosters, value, maxValue); },
    Morphine: function (value, maxValue) { return getNPCItem(ItemsEnum.Morphine, value, maxValue); },
    Painkiller: function (value, maxValue) { return getNPCItem(ItemsEnum.Painkiller, value, maxValue); },
    Shmowder: function (value, maxValue) { return getNPCItem(ItemsEnum.Shmowder, value, maxValue); },
    Tincture: function (value, maxValue) { return getNPCItem(ItemsEnum.Tincture, value, maxValue); },
    TincturePlus: function (value, maxValue) { return getNPCItem(ItemsEnum.TincturePlus, value, maxValue); },
    AnyTincture: function (value, maxValue) { return getNPCItem(ItemsEnum.AnyTincture, value, maxValue); },
    Antibiotic: function (value, maxValue) { return getNPCItem(ItemsEnum.Antibiotic, value, maxValue); },
    AntibioticPlus: function (value, maxValue) { return getNPCItem(ItemsEnum.AntibioticPlus, value, maxValue); },
    HomemadeAntibiotic: function (value, maxValue) { return getNPCItem(ItemsEnum.HomemadeAntibiotic, value, maxValue); },
    Ferromycinium: function (value, maxValue) { return getNPCItem(ItemsEnum.Ferromycinium, value, maxValue); },
    FerromyciniumPlus: function (value, maxValue) { return getNPCItem(ItemsEnum.FerromyciniumPlus, value, maxValue); },
    Monomycinium: function (value, maxValue) { return getNPCItem(ItemsEnum.Monomycinium, value, maxValue); },
    Neomycinium: function (value, maxValue) { return getNPCItem(ItemsEnum.Neomycinium, value, maxValue); },
    NeomyciniumPlus: function (value, maxValue) { return getNPCItem(ItemsEnum.NeomyciniumPlus, value, maxValue); },

    // 📦 Misc
    Beetle: function (value, maxValue) { return getNPCItem(ItemsEnum.Beetle, value, maxValue); },
    Chalk: function (value, maxValue) { return getNPCItem(ItemsEnum.Chalk, value, maxValue); },
    Button: function (value, maxValue) { return getNPCItem(ItemsEnum.Button, value, maxValue); },
    Marbles: function (value, maxValue) { return getNPCItem(ItemsEnum.Marbles, value, maxValue); },
    ScrapName: function (value, maxValue) { return getNPCItem(ItemsEnum.ScrapName, value, maxValue); },
    Package: function (value, maxValue) { return getNPCItem(ItemsEnum.Package, value, maxValue); },
    Fingernail: function (value, maxValue) { return getNPCItem(ItemsEnum.Fingernail, value, maxValue); },
    Needle: function (value, maxValue) { return getNPCItem(ItemsEnum.Needle, value, maxValue); },
    Thread: function (value, maxValue) { return getNPCItem(ItemsEnum.Thread, value, maxValue); },
    Thimble: function (value, maxValue) { return getNPCItem(ItemsEnum.Thimble, value, maxValue); },
    Spindle: function (value, maxValue) { return getNPCItem(ItemsEnum.Spindle, value, maxValue); },
    SafetyPin: function (value, maxValue) { return getNPCItem(ItemsEnum.SafetyPin, value, maxValue); },
    FishingHooks: function (value, maxValue) { return getNPCItem(ItemsEnum.FishingHooks, value, maxValue); },
    Scissors: function (value, maxValue) { return getNPCItem(ItemsEnum.Scissors, value, maxValue); },
    Razor: function (value, maxValue) { return getNPCItem(ItemsEnum.Razor, value, maxValue); },
    Tweezers: function (value, maxValue) { return getNPCItem(ItemsEnum.Tweezers, value, maxValue); },
    Grindstone: function (value, maxValue) { return getNPCItem(ItemsEnum.Grindstone, value, maxValue); },
    Chisel: function (value, maxValue) { return getNPCItem(ItemsEnum.Chisel, value, maxValue); },
    Spring: function (value, maxValue) { return getNPCItem(ItemsEnum.Spring, value, maxValue); },
    MetalScrap: function (value, maxValue) { return getNPCItem(ItemsEnum.MetalScrap, value, maxValue); },
    Match: function (value, maxValue) { return getNPCItem(ItemsEnum.Match, value, maxValue); },
    Candle: function (value, maxValue) { return getNPCItem(ItemsEnum.Candle, value, maxValue); },
    Soap: function (value, maxValue) { return getNPCItem(ItemsEnum.Soap, value, maxValue); },
    Bell: function (value, maxValue) { return getNPCItem(ItemsEnum.Bell, value, maxValue); },
    WaterBottle: function (value, maxValue) { return getNPCItem(ItemsEnum.WaterBottle, value, maxValue); }
};

function getNPCTypeFolderName(npcType) {
    switch (npcType) {
        case NPCTypesEnum.Kid:
            return 'children';
        case NPCTypesEnum.Adult:
            return 'adults';
        case NPCTypesEnum.Infected:
            return 'infected';
    }
}

function getNPCTypeName(npcType) {
    switch (npcType) {
        case NPCTypesEnum.Kid:
            return isPageInPortuguese ? 'Criancas' : 'Children';
        case NPCTypesEnum.Adult:
            return isPageInPortuguese ? 'Adultos' : 'Adults';
        case NPCTypesEnum.Infected:
            return isPageInPortuguese ? 'Infectados' : 'Infected';
    }
}

function getPersonaName(persona) {
    switch (persona) {
        case PersonaEnum.ShmowdersGirl:
            return isPageInPortuguese ? 'Menina dos Podinzin' : 'Shmowders Girl';
        case PersonaEnum.Junior:
            return isPageInPortuguese ? 'Júnior' : 'Junior';
        case PersonaEnum.SuspendersBoy:
            return isPageInPortuguese ? 'Garoto de Suspensórios' : 'Suspenders Boy';
        case PersonaEnum.PopularBoy:
            return isPageInPortuguese ? 'Garoto Popular' : 'Popular Boy';
        case PersonaEnum.PigtailsGirl:
            return isPageInPortuguese ? 'Menina de Chiquinhas' : 'Pigtails Girl';
        case PersonaEnum.SteppeGirl:
            return isPageInPortuguese ? 'Menina da Estepe' : 'Steppe Girl';

        case PersonaEnum.Drunk:
            return isPageInPortuguese ? 'Bêbado' : 'Drunk';
        case PersonaEnum.Guard:
            return isPageInPortuguese ? 'Guarda' : 'Guard';
        case PersonaEnum.SteppeMan:
            return isPageInPortuguese ? 'Homem da Estepe' : 'Steppe Man';
        case PersonaEnum.SteppeWoman:
            return isPageInPortuguese ? 'Mulher da Estepe' : 'Steppe Woman';
        case PersonaEnum.HerbBride:
            return isPageInPortuguese ? 'Dançarina das Ervas' : 'Herb Bride';
        case PersonaEnum.HumbleWoman:
            return isPageInPortuguese ? 'Mulher Humilde' : 'Humble Woman';
        case PersonaEnum.CommonMan:
            return isPageInPortuguese ? 'Homem Comum' : 'Common Man';
        case PersonaEnum.StylishWoman:
            return isPageInPortuguese ? 'Mulher Estilosa' : 'Stylish Woman';
        case PersonaEnum.StylishMan:
            return isPageInPortuguese ? 'Homem Estiloso' : 'Stylish Man';
        case PersonaEnum.ClassyWoman:
            return isPageInPortuguese ? 'Mulher de Classe' : 'Classy Woman';

        case PersonaEnum.InfectedDrunk:
            return isPageInPortuguese ? 'Bêbado Infectado' : 'Infected Drunk';
        case PersonaEnum.InfectedSteppeMan:
            return isPageInPortuguese ? 'Homem da Estepe Infectado' : 'Infected Steppe Man';
        case PersonaEnum.InfectedSteppeWoman:
            return isPageInPortuguese ? 'Mulher da Estepe Infectada' : 'Infected Steppe Woman';
        case PersonaEnum.InfectedHumbleWoman:
            return isPageInPortuguese ? 'Mulher Humilde Infectada' : 'Infected Humble Woman';
        case PersonaEnum.InfectedCommonMan:
            return isPageInPortuguese ? 'Homem Comum Infectado' : 'Infected Common Man';
        case PersonaEnum.InfectedStylishWoman:
            return isPageInPortuguese ? 'Mulher Estilosa Infectada' : 'Infected Stylish Woman';
        case PersonaEnum.InfectedStylishMan:
            return isPageInPortuguese ? 'Homem Estiloso Infectado' : 'Infected Stylish Man';
        case PersonaEnum.InfectedClassyWoman:
            return isPageInPortuguese ? 'Mulher de Classe Infectada' : 'Infected Classy Woman';
    }
}

function createNPC(npcData) {
    const npcTypeFolderPath =
        basePath
        + 'assets/pages/trading/img/npcs/'
        + getNPCTypeFolderName(npcData.type);

    return {
        name: getPersonaName(npcData.persona),
        persona: npcData.persona,
        type: npcData.type,
        portraitImgPath:
            npcTypeFolderPath + '/portrait/' + npcData.portraitImgFileName + '.jpg',
        backgroundImgPath:
            npcTypeFolderPath + '/background/' + npcData.backgroundImgFileName + '.jpg',
        wants: npcData.wants,
        mayHave: npcData.mayHave
    };
}

const npcList = [
    // 🧒 Kids ----------------------------------------------------------------------------------------------
    createNPC({
        persona: PersonaEnum.ShmowdersGirl,
        type: NPCTypesEnum.Kid,
        portraitImgFileName: 'shmowders-girl',
        backgroundImgFileName: 'shmowders-girl-background',
        wants: [
            Items.Spindle(5), Items.Bell(6), Items.Walnuts(5), Items.Chestnuts(4),
            Items.Peanuts(2), Items.Hazelnuts(2), Items.Ring(7), Items.Beetle(2),
            Items.Raisins(3), Items.Button(4), Items.Marbles(3), Items.Chalk(3),
            Items.SafetyPin(3)
        ],
        mayHave: [
            Items.Ferromycinium(8), Items.Egg(5), Items.Fingernail(6), Items.Morphine(6),
            Items.ImmunityBoosters(6), Items.Shmowder(35)
        ]
    }),

    createNPC({
        persona: PersonaEnum.Junior,
        type: NPCTypesEnum.Kid,
        portraitImgFileName: 'junior',
        backgroundImgFileName: 'junior-background',
        wants: [
            Items.Spring(3), Items.MetalScrap(1), Items.Scissors(3), Items.Thimble(4),
            Items.SafetyPin(2), Items.Marbles(3), Items.Walnuts(2), Items.Peanuts(4),
            Items.Hazelnuts(3), Items.Chestnuts(2), Items.Raisins(5), Items.Beetle(3)
        ],
        mayHave: [
            Items.Egg(5), Items.Needle(3), Items.ImmunityBoosters(6), Items.Soap(2),
            Items.Morphine(6), Items.Fingernail(6), Items.Apple(6)
        ]
    }),

    createNPC({
        persona: PersonaEnum.SuspendersBoy,
        type: NPCTypesEnum.Kid,
        portraitImgFileName: 'suspenders-boy',
        backgroundImgFileName: 'suspenders-boy-background',
        wants: [
            Items.Bell(4), Items.MetalScrap(4), Items.SafetyPin(2), Items.Chalk(2),
            Items.Marbles(2), Items.Walnuts(2), Items.Charm(5), Items.ScrapName(4),
            Items.Peanuts(2), Items.Hazelnuts(5), Items.Chestnuts(3), Items.Raisins(4),
            Items.Button(4), Items.Beetle(3)
        ],
        mayHave: [
            Items.FerromyciniumPlus(9), Items.RevolverAmmo(4), Items.Fingernail(6), Items.Egg(5),
            Items.Monomycinium(8), Items.Neomycinium(8)
        ]
    }),

    createNPC({
        persona: PersonaEnum.PopularBoy,
        type: NPCTypesEnum.Kid,
        portraitImgFileName: 'popular-boy',
        backgroundImgFileName: 'popular-boy-background',
        wants: [
            Items.FishingHooks(3), Items.Scissors(4), Items.Razor(5), Items.Needle(2),
            Items.Match(1), Items.Charm(6), Items.PocketWatch(7)
        ],
        mayHave: [
            Items.ImmunityBoosters(8), Items.Fingernail(6), Items.SmokedFish(7), Items.RifleAmmo(8)
        ]
    }),

    createNPC({
        persona: PersonaEnum.PigtailsGirl,
        type: NPCTypesEnum.Kid,
        portraitImgFileName: 'pigtails-girl',
        backgroundImgFileName: 'pigtails-girl-background',
        wants: [
            Items.Candle(4), Items.Match(1), Items.Thread(2), Items.Thimble(3),
            Items.Scissors(3), Items.Needle(3), Items.SafetyPin(4), Items.Button(4),
            Items.Ring(6), Items.Charm(6), Items.Bracelet(6), Items.Spindle(4)
        ],
        mayHave: [
            Items.NeomyciniumPlus(9), Items.Morphine(10), Items.Fingernail(6), Items.SmokedFish(7),
            Items.Ferromycinium(8)
        ]
    }),

    createNPC({
        persona: PersonaEnum.SteppeGirl,
        type: NPCTypesEnum.Kid,
        portraitImgFileName: 'steppe-girl',
        backgroundImgFileName: 'steppe-girl-background',
        wants: [
            Items.Thimble(3), Items.Thread(3), Items.Needle(1), Items.Candle(4),
            Items.Scissors(4), Items.Marbles(4), Items.FishingHooks(2), Items.Charm(6),
            Items.Beetle(5)
        ],
        mayHave: [
            Items.Neomycinium(8), Items.Package(8), Items.Fingernail(6), Items.Tweezers(2),
            Items.Kashk(6), Items.ShotgunAmmo(6)
        ]
    }),

    // 🧑 Adults ---------------------------------------------------------------------------------------------
    createNPC({
        persona: PersonaEnum.Drunk,
        type: NPCTypesEnum.Adult,
        portraitImgFileName: 'drunk',
        backgroundImgFileName: 'drunk-background',
        wants: [
            Items.WaterBottle(1)
        ],
        mayHave: [
            Items.Tourniquet(3), Items.Bandage(4)
        ]
    }),

    createNPC({
        persona: PersonaEnum.Guard,
        type: NPCTypesEnum.Adult,
        portraitImgFileName: 'guard',
        backgroundImgFileName: 'guard-background',
        wants: [
            Items.Lockpick(1, 12), Items.Knife(1, 24)
        ],
        mayHave: [
            Items.Toast(5), Items.ImmunityBoosters(4), Items.Morphine(5), Items.RevolverAmmo(4)
        ]
    }),

    createNPC({
        persona: PersonaEnum.SteppeMan,
        type: NPCTypesEnum.Adult,
        portraitImgFileName: 'steppe-man',
        backgroundImgFileName: 'steppe-man-background',
        wants: [
            Items.Spring(2), Items.Tweezers(4), Items.MetalScrap(3), Items.Candle(4),
            Items.Charm(6)
        ],
        mayHave: [
            Items.Pemmican(6), Items.FishingHooks(2), Items.Match(2), Items.Chisel(3),
            Items.Hazelnuts(2), Items.Grindstone(4)
        ]
    }),

    createNPC({
        persona: PersonaEnum.SteppeWoman,
        type: NPCTypesEnum.Adult,
        portraitImgFileName: 'steppe-woman',
        backgroundImgFileName: 'steppe-woman-background',
        wants: [
            Items.Bell(4), Items.Soap(4), Items.Spindle(6), Items.ImmunityBoosters(4),
            Items.Tourniquet(4), Items.Bandage(6), Items.Charm(5), Items.Bracelet(6),
            Items.Ring(6)
        ],
        mayHave: [
            Items.Needle(3), Items.SafetyPin(5), Items.Marbles(2), Items.Thread(3),
            Items.Kashk(4), Items.Pemmican(6), Items.Thimble(4)
        ]
    }),

    createNPC({
        persona: PersonaEnum.HerbBride,
        type: NPCTypesEnum.Adult,
        portraitImgFileName: 'herb-bride',
        backgroundImgFileName: 'herb-bride-background',
        wants: [
            Items.Bell(6), Items.Candle(5), Items.Thread(4), Items.Tincture(4),
            Items.TincturePlus(6), Items.Thimble(3), Items.Match(1)
        ],
        mayHave: [
            Items.Pemmican(6), Items.Spindle(3), Items.Grindstone(2), Items.Charm(4),
            Items.Scissors(2), Items.Razor(3), Items.Kashk(4), Items.Chalk(2),
            Items.Beetle(2)
        ]
    }),

    createNPC({
        persona: PersonaEnum.HumbleWoman,
        type: NPCTypesEnum.Adult,
        portraitImgFileName: 'humble-woman',
        backgroundImgFileName: 'humble-woman-background',
        wants: [
            Items.Soap(3), Items.Tourniquet(3), Items.Bandage(4), Items.Spindle(5),
            Items.ImmunityBoosters(3), Items.Charm(6), Items.Bracelet(6), Items.Ring(6)
        ],
        mayHave: [
            Items.Thread(5), Items.Needle(3), Items.Lemon(3), Items.Egg(4),
            Items.Thimble(3), Items.SafetyPin(4)
        ]
    }),

    createNPC({
        persona: PersonaEnum.CommonMan,
        type: NPCTypesEnum.Adult,
        portraitImgFileName: 'common-man',
        backgroundImgFileName: 'common-man-background',
        wants: [
            Items.Grindstone(3), Items.Chisel(2), Items.Razor(4), Items.Match(1),
            Items.Charm(6), Items.PocketWatch(8)
        ],
        mayHave: [
            Items.Candle(3), Items.Peanuts(2), Items.Spring(3), Items.MetalScrap(4),
            Items.Toast(5)
        ]
    }),

    createNPC({
        persona: PersonaEnum.StylishWoman,
        type: NPCTypesEnum.Adult,
        portraitImgFileName: 'stylish-woman',
        backgroundImgFileName: 'stylish-woman-background',
        wants: [
            Items.Soap(4), Items.ImmunityBoosters(3), Items.Spindle(4), Items.Tourniquet(3),
            Items.Bandage(5), Items.Charm(6), Items.Bracelet(7), Items.Ring(7)
        ],
        mayHave: [
            Items.SmokedMeat(8), Items.Thread(4), Items.Chestnuts(2), Items.Needle(3),
            Items.Thimble(5), Items.SafetyPin(3)
        ]
    }),

    createNPC({
        persona: PersonaEnum.StylishMan,
        type: NPCTypesEnum.Adult,
        portraitImgFileName: 'stylish-man',
        backgroundImgFileName: 'stylish-man-background',
        wants: [
            Items.Fingernail(4), Items.Razor(3), Items.Match(1), Items.PocketWatch(8)
        ],
        mayHave: [
            Items.Coffee(7), Items.Walnuts(2), Items.Kashk(5)
        ]
    }),

    createNPC({
        persona: PersonaEnum.ClassyWoman,
        type: NPCTypesEnum.Adult,
        portraitImgFileName: 'classy-woman',
        backgroundImgFileName: 'classy-woman-background',
        wants: [
            Items.Thimble(2), Items.Thread(2), Items.Candle(3), Items.ImmunityBoosters(3),
            Items.Tourniquet(3), Items.Bandage(4), Items.Fingernail(5), Items.Spindle(3),
            Items.Ring(10), Items.Bracelet(10)
        ],
        mayHave: [
            Items.SafetyPin(2), Items.Raisins(3), Items.Apple(4)
        ]
    }),

    // 🤒 Infected --------------------------------------------------------------------------------------------
    createNPC({
        persona: PersonaEnum.InfectedDrunk,
        type: NPCTypesEnum.Infected,
        portraitImgFileName: 'infected-drunk',
        backgroundImgFileName: 'infected-drunk-background',
        wants: [
            Items.AnyTincture(3), Items.ImmunityBoosters(3), Items.Morphine(4), Items.HomemadeAntibiotic(5, 9),
            Items.Antibiotic(7), Items.AntibioticPlus(10), Items.Painkiller(3, 8)
        ],
        mayHave: [
            Items.Peanuts(1), Items.PocketWatch(4), Items.Razor(1), Items.Toast(5),
            Items.Candle(1), Items.Spring(1), Items.MetalScrap(2)
        ]
    }),

    createNPC({
        persona: PersonaEnum.InfectedSteppeMan,
        type: NPCTypesEnum.Infected,
        portraitImgFileName: 'infected-steppe-man',
        backgroundImgFileName: 'infected-steppe-man-background',
        wants: [
            Items.Tincture(3), Items.TincturePlus(4), Items.HomemadeAntibiotic(6, 10), Items.Painkiller(3, 7)
        ],
        mayHave: [
            Items.Pemmican(5), Items.FishingHooks(1), Items.Match(1), Items.Package(4),
            Items.Tan(3)
        ]
    }),

    createNPC({
        persona: PersonaEnum.InfectedSteppeWoman,
        type: NPCTypesEnum.Infected,
        portraitImgFileName: 'infected-steppe-woman',
        backgroundImgFileName: 'infected-steppe-woman-background',
        wants: [
            Items.Tincture(3), Items.TincturePlus(4), Items.HomemadeAntibiotic(7, 11), Items.Painkiller(5, 10)
        ],
        mayHave: [
            Items.SmokedFish(7), Items.Charm(3), Items.Ring(4), Items.Fingernail(1),
            Items.Pemmican(6), Items.Kashk(4), Items.Marbles(1), Items.Needle(3)
        ]
    }),

    createNPC({
        persona: PersonaEnum.InfectedHumbleWoman,
        type: NPCTypesEnum.Infected,
        portraitImgFileName: 'infected-humble-woman',
        backgroundImgFileName: 'infected-humble-woman-background',
        wants: [
            Items.Morphine(4), Items.ImmunityBoosters(3), Items.Tincture(2), Items.TincturePlus(3),
            Items.Antibiotic(7), Items.AntibioticPlus(10), Items.Painkiller(3, 8), Items.HomemadeAntibiotic(5, 9)
        ],
        mayHave: [
            Items.Soap(1), Items.Ring(3), Items.Thimble(1), Items.Egg(3)
        ]
    }),

    createNPC({
        persona: PersonaEnum.InfectedCommonMan,
        type: NPCTypesEnum.Infected,
        portraitImgFileName: 'infected-common-man',
        backgroundImgFileName: 'infected-common-man-background',
        wants: [
            Items.AnyTincture(3), Items.ImmunityBoosters(3), Items.Morphine(4), Items.HomemadeAntibiotic(5, 9),
            Items.Antibiotic(7), Items.AntibioticPlus(10), Items.Painkiller(3, 8)
        ],
        mayHave: [
            Items.Peanuts(1), Items.PocketWatch(4), Items.Razor(1), Items.Toast(5),
            Items.Candle(1), Items.Spring(1), Items.MetalScrap(2)
        ]
    }),

    createNPC({
        persona: PersonaEnum.InfectedStylishWoman,
        type: NPCTypesEnum.Infected,
        portraitImgFileName: 'infected-stylish-woman',
        backgroundImgFileName: 'infected-stylish-woman-background',
        wants: [
            Items.ImmunityBoosters(3), Items.Morphine(4), Items.Antibiotic(7), Items.AntibioticPlus(10),
            Items.Tincture(2), Items.TincturePlus(3), Items.HomemadeAntibiotic(5, 9), Items.Painkiller(3, 8)
        ],
        mayHave: [
            Items.Thimble(1), Items.Egg(3), Items.Soap(1), Items.Ring(3)
        ]
    }),

    createNPC({
        persona: PersonaEnum.InfectedStylishMan,
        type: NPCTypesEnum.Infected,
        portraitImgFileName: 'infected-stylish-man',
        backgroundImgFileName: 'infected-stylish-man-background',
        wants: [
            Items.ImmunityBoosters(3), Items.Morphine(4), Items.Antibiotic(7), Items.AntibioticPlus(10)
        ],
        mayHave: [
            Items.Apple(3), Items.Walnuts(1), Items.Coffee(6), Items.PocketWatch(3)
        ]
    }),

    createNPC({
        persona: PersonaEnum.InfectedClassyWoman,
        type: NPCTypesEnum.Infected,
        portraitImgFileName: 'infected-classy-woman',
        backgroundImgFileName: 'infected-classy-woman-background',
        wants: [
            Items.ImmunityBoosters(3), Items.Morphine(4), Items.Antibiotic(7), Items.AntibioticPlus(10)
        ],
        mayHave: [
            Items.Raisins(2), Items.Bracelet(4), Items.SafetyPin(1), Items.Ring(4),
            Items.Apple(3)
        ]
    })
];

// |---------------------| 🗂️ NPC Type Selection Screen 🗂️ |--------------------|

function openNPCTypeSelectionScreen() {
    const tradeAppSection = document.getElementById('trade-app-section');

    tradeAppSection.insertAdjacentHTML(
        'afterbegin',
        "<div id='npc-type-selection-screen-div'>"
            + "<header id='npc-type-title-header'>"
                + '<h2>' + (isPageInPortuguese ? 'Com quem deseja trocar?' : 'Who do you want to trade with?') + '</h2>'
            + '</header>'
            + "<button id='npc-type-children-button' onclick='selectNPCType(NPCTypesEnum.Kid, this)'>"
                + '<span>' + getNPCTypeName(NPCTypesEnum.Kid) + '</span>'
            + '</button>'
            + "<button id='npc-type-adults-button' onclick='selectNPCType(NPCTypesEnum.Adult, this)'>"
                + '<span>' + getNPCTypeName(NPCTypesEnum.Adult) + '</span>'
            + '</button>'
            + "<button id='npc-type-infected-button' onclick='selectNPCType(NPCTypesEnum.Infected, this)'>"
                + '<span>' + getNPCTypeName(NPCTypesEnum.Infected) + '</span>'
            + '</button>' +
        '</div>'
    );

    const npcTypeSelectionScreenDiv = document.getElementById('npc-type-selection-screen-div');

    forceElementStylesUpdate(npcTypeSelectionScreenDiv);

    npcTypeSelectionScreenDiv.classList.add('showing');
}

function animateCloseNPCTypeSelectionScreen(selectedNPCTypeButton, onClosedScreen) {
    const tradeAppSection = document.getElementById('trade-app-section');
    const npcTypeSelectionScreenDiv = document.getElementById('npc-type-selection-screen-div');

    const npcTypeButtons = npcTypeSelectionScreenDiv.querySelectorAll('button');

    for (var idx = 0; idx < npcTypeButtons.length; idx++) {
        const npcTypeButton = npcTypeButtons[idx];

        // All buttons except the clicked one move down
        if (npcTypeButton !== selectedNPCTypeButton) {
            npcTypeButton.classList.add('unselected-button');
        }
    }

    // The screen stops taking clicks right away,
    // but its fade out has a transition delay that waits for the button click animation
    npcTypeSelectionScreenDiv.classList.remove('showing');

    setTimeout(
        function () {
            tradeAppSection.removeChild(npcTypeSelectionScreenDiv);

            onClosedScreen();
        },
        getIsMobileScreen() ? 800 : 1000
    );
}

function selectNPCType(npcType, npcTypeButton) {
    animateElementClick(npcTypeButton, 'npc-type-button-click-animation');

    animateCloseNPCTypeSelectionScreen(
        npcTypeButton,
        function () {
            openNPCSelectionScreen(npcType);
        }
    );
}


// |-----------------------| 👥 NPC Selection Screen 👥 |------------------------|

function openNPCSelectionScreen(npcType) {
    const tradeAppSection = document.getElementById('trade-app-section');

    const npcsOfTypeList = npcList.filter(
        function (npc) {
            return npc.type === npcType;
        }
    );

    var npcButtonsHTML = '';

    for (var idx = 0; idx < npcsOfTypeList.length; idx++) {
        const npc = npcsOfTypeList[idx];

        npcButtonsHTML +=
            "<button onclick='selectNPC(" + npc.persona + ", this)' style='background-image: url(" + npc.portraitImgPath + ")'>"
            + '</button>';
    }

    tradeAppSection.insertAdjacentHTML(
        'afterbegin',
        "<div id='npc-selection-screen-div' class='" + getNPCTypeFolderName(npcType) + "-selection-screen'>"
            + "<header id='npc-selection-header'>"
                + "<div id='npc-selection-title-div'>"
                    + '<h2>' + getNPCTypeName(npcType) + '</h2>'
                + '</div>'
                + "<button id='npc-selection-back-button' onclick='backToNPCTypeSelectionScreen(this)'>"
                    + "<img src='" + tradeAppImgBasePath + "back-button.svg' alt='" + (isPageInPortuguese ? 'Voltar' : 'Back') + "'>"
                + '</button>'
            + '</header>'
            + npcButtonsHTML +
        '</div>'
    );

    const npcSelectionScreenDiv = document.getElementById('npc-selection-screen-div');

    const npcButtons = npcSelectionScreenDiv.querySelectorAll('#npc-selection-screen-div > button');

    const baseFadeInDurationSeconds = 0.2;

    // Each portrait fades in a little slower than the previous one
    for (idx = 0; idx < npcButtons.length; idx++) {
        const extraDurationPerPositionSeconds = idx * 0.14;
        const fadeInDurationSeconds = baseFadeInDurationSeconds + extraDurationPerPositionSeconds;

        npcButtons[idx].style.transitionDuration = fadeInDurationSeconds + 's';
    }

    forceElementStylesUpdate(npcSelectionScreenDiv);

    npcSelectionScreenDiv.classList.add('showing');
}

function selectNPC(npcPersona, npcButton) {
    animateElementClick(npcButton, 'npc-button-click-animation');

    animateSelectAndCloseNPCSelectionScreen(
        function () {
            openNPCTradeScreen(npcPersona);

            // On desktop the trade screen opens while the clicked portrait is still fading out over it,
            // so the selection screen is only removed when the portrait click animation ends
            setTimeout(
                function () {
                    const tradeAppSection = document.getElementById('trade-app-section');
                    const npcSelectionScreenDiv = document.getElementById('npc-selection-screen-div');

                    tradeAppSection.removeChild(npcSelectionScreenDiv);
                },
                getIsMobileScreen() ? 0 : 500
            );
        }
    );
}

function backToNPCTypeSelectionScreen(backButton) {
    animateElementClick(backButton, 'app-button-click-animation');

    animateCloseNPCSelectionScreen(
        function () {
            openNPCTypeSelectionScreen();
        }
    );
}

function animateSelectAndCloseNPCSelectionScreen(onClosedScreen) {
    const npcSelectionScreenDiv = document.getElementById('npc-selection-screen-div');

    const npcButtons = npcSelectionScreenDiv.querySelectorAll('#npc-selection-screen-div > button');

    // The other portraits fade out together, with the CSS duration
    for (var idx = 0; idx < npcButtons.length; idx++) {
        npcButtons[idx].style.removeProperty('transition-duration');
    }

    npcSelectionScreenDiv.classList.remove('showing');

    // On desktop the trade screen opens halfway through the click animation,
    // so the NPC background shows up behind the clicked portrait while it fades out
    setTimeout(
        onClosedScreen,
        getIsMobileScreen() ? 750 : 450
    );
}

function animateCloseNPCSelectionScreen(onClosedScreen) {
    const tradeAppSection = document.getElementById('trade-app-section');
    const npcSelectionScreenDiv = document.getElementById('npc-selection-screen-div');

    const npcButtons = npcSelectionScreenDiv.querySelectorAll('#npc-selection-screen-div > button');

    // The portraits fade out in reverse order, the last one first
    for (var idx = 0; idx < npcButtons.length; idx++) {
        const npcButton = npcButtons[idx];

        const fadeOutDurationSeconds = 0.2 + (npcButtons.length - 1 - idx) * 0.14;

        npcButton.style.transitionDuration = fadeOutDurationSeconds + 's';
    }

    npcSelectionScreenDiv.classList.remove('showing');

    setTimeout(
        function () {
            tradeAppSection.removeChild(npcSelectionScreenDiv);

            onClosedScreen();
        },
        600
    );
}

// |-------------------------| 🤝 NPC Trade Screen 🤝 |--------------------------|

const tradeCounterLimit = 99;

function getTradeItemsDivsHTML(items, npcItemRelationshipType) {
    var tradeItemsHTML = '';

    for (var idx = 0; idx < items.length; idx++) {
        const item = items[idx];

        // Items the NPC Wants add to the counter
        // Items the NPC May Have subtract from it
        const itemValue =
            npcItemRelationshipType === NPCItemRelationshipTypeEnum.Wants
            ? item.value
            : -item.value;

        tradeItemsHTML +=
            "<div class='trade-item-div' onclick='addTradeItem(this, \"" + item.displayName + "\", " + itemValue + ", \"" + item.displayValue + "\")' onmouseover='scheduleItemInfoModal(this, \"" + item.displayName + "\", \"" + item.displayValue + "\")' onmouseout='hideItemInfoModal()' style='background-image: url(" + item.imgPath + ")'>"
                + "<p class='trade-item-quantity'></p>"
                + "<button class='remove-trade-item-button' onclick='removeTradeItem(this, " + itemValue + ", event)' onmouseover='event.stopPropagation()'></button>" +
            '</div>';
    }

    return tradeItemsHTML;
}

function openNPCTradeScreen(npcPersonaToShow) {
    const tradeAppSection = document.getElementById('trade-app-section');

    const npcData = npcList.filter(
        function (npcData) {
            return npcData.persona === npcPersonaToShow;
        }
    )[0];

    tradeAppSection.insertAdjacentHTML(
        'afterbegin',
        "<div id='npc-trade-screen-div' style='background-image: url(" + npcData.backgroundImgPath + ")'>"
            + "<picture id='npc-trade-portrait-mobile'>"
                + "<img src='" + npcData.portraitImgPath + "' alt='" + npcData.name + "'>"
            + '</picture>'
            + "<button id='npc-trade-back-button' onclick='backToNPCSelectionScreen(" + npcData.type + ", this)'>"
                + "<img src='" + tradeAppImgBasePath + "back-button.svg' alt='" + (isPageInPortuguese ? 'Voltar' : 'Back') + "'>"
            + '</button>'
            + "<button id='npc-trade-reset-button' onclick='resetTrade(this)'>"
                + "<img src='" + tradeAppImgBasePath + "reset-button.svg' alt='" + (isPageInPortuguese ? 'Reiniciar troca' : 'Reset trade') + "'>"
            + '</button>'
            + "<div id='may-have-panel-div'>"
                + "<header class='trade-panel-header'>"
                    + '<h2>' + (isPageInPortuguese ? 'Pode ter:' : 'May have:') + '</h2>'
                + '</header>'
                + "<div class='trade-panel-items-div'>"
                    + getTradeItemsDivsHTML(npcData.mayHave, NPCItemRelationshipTypeEnum.MayHave)
                + '</div>'
            + '</div>'
            + "<div id='trade-counter-div'>"
                + '<p>0</p>'
            + '</div>'
            + "<div id='wants-panel-div'>"
                + "<header class='trade-panel-header'>"
                    + '<h2>' + (isPageInPortuguese ? 'Interesse:' : 'Wants:') + '</h2>'
                + '</header>'
                + "<div class='trade-panel-items-div'>"
                    + getTradeItemsDivsHTML(npcData.wants, NPCItemRelationshipTypeEnum.Wants)
                + '</div>'
            + '</div>' +
        '</div>'
    );

    const npcTradeScreenDiv = document.getElementById('npc-trade-screen-div');

    forceElementStylesUpdate(npcTradeScreenDiv);

    npcTradeScreenDiv.classList.add('showing');
}

function backToNPCSelectionScreen(npcType, backButton) {
    animateElementClick(backButton, 'app-button-click-animation');

    animateCloseNPCTradeScreen(
        function () {
            openNPCSelectionScreen(npcType);
        }
    );
}

function animateCloseNPCTradeScreen(onClosedScreen) {
    const tradeAppSection = document.getElementById('trade-app-section');
    const npcTradeScreenDiv = document.getElementById('npc-trade-screen-div');

    npcTradeScreenDiv.classList.add('blurred-screen');

    npcTradeScreenDiv.classList.remove('showing');

    setTimeout(
        function () {
            tradeAppSection.removeChild(npcTradeScreenDiv);

            onClosedScreen();
        },
        getIsMobileScreen() ? 600 : 400
    );
}

// |----------------------------| 🧮 Trade Counter 🧮 |----------------------------|

function getTradeCounterCurrentValue() {
    const tradeCounterParagraph = document.querySelector('#trade-counter-div p');

    return Number(tradeCounterParagraph.innerHTML);
}

function updateTradeCounterValue(newCounterValue) {
    const tradeCounterDiv = document.getElementById('trade-counter-div');
    const tradeCounterParagraph = tradeCounterDiv.querySelector('p');

    tradeCounterParagraph.innerHTML =
        newCounterValue > 0
        ? ('+' + newCounterValue)
        : newCounterValue;

    tradeCounterParagraph.classList.remove('green-color');
    tradeCounterParagraph.classList.remove('red-color');

    if (newCounterValue != 0) {
        newCounterValue > 0
        ? tradeCounterParagraph.classList.add('green-color')
        : tradeCounterParagraph.classList.add('red-color');
    }
}

function getIsTradeCounterResultValid(value) {
    return value <= tradeCounterLimit && value >= -tradeCounterLimit;
}

function getTradeItemQuantity(tradeItemDiv) {
    const tradeItemQuantityParagraph = tradeItemDiv.querySelector('.trade-item-quantity');

    return Number(tradeItemQuantityParagraph.innerHTML);
}

function updateTradeItemQuantity(tradeItemDiv, quantityToSet) {
    const tradeItemQuantityParagraph = tradeItemDiv.querySelector('.trade-item-quantity');

    if (quantityToSet > 0) {
        tradeItemQuantityParagraph.innerHTML = quantityToSet;
        tradeItemDiv.classList.add('selected-trade-item-div');

        return;
    }

    tradeItemQuantityParagraph.innerHTML = '';
    tradeItemDiv.classList.remove('selected-trade-item-div');    
}

function addTradeItem(tradeItemDiv, itemName, itemValue, itemDisplayValue) {
    const tradeCounterResult = getTradeCounterCurrentValue() + itemValue;

    if (!getIsTradeCounterResultValid(tradeCounterResult)) {
        return; // If the result is Invalid, it doens't do anything
    }

    playSoundEffect(AudioTypesEnum.AddItem);    

    updateTradeCounterValue(tradeCounterResult);
    updateTradeItemQuantity(tradeItemDiv, getTradeItemQuantity(tradeItemDiv) + 1);

    // Hides and resets the Item Info Modal display timer on every click
    hideItemInfoModal();
    scheduleItemInfoModal(tradeItemDiv, itemName, itemDisplayValue);    
}

function removeTradeItem(removeTradeItemButton, counterValue, clickEvent) {
    // The button sits inside the item div, whose own click adds the item without this 
    clickEvent.stopPropagation();

    const newTradeCounterValue = getTradeCounterCurrentValue() - counterValue;

    if (!getIsTradeCounterResultValid(newTradeCounterValue)) {
        return;
    }

    playSoundEffect(AudioTypesEnum.RemoveItem);    

    const tradeItemDiv = removeTradeItemButton.parentNode;    

    updateTradeCounterValue(newTradeCounterValue);
    updateTradeItemQuantity(tradeItemDiv, getTradeItemQuantity(tradeItemDiv) - 1);
}

function resetTrade(resetButton) {
    const tradeItemDivs = document.querySelectorAll('#npc-trade-screen-div .trade-item-div');

    animateElementClick(resetButton, 'app-button-click-animation');

    for (var idx = 0; idx < tradeItemDivs.length; idx++) {
        const tradeItemDiv = tradeItemDivs[idx];

        updateTradeItemQuantity(tradeItemDiv, 0);
    }

    updateTradeCounterValue(0);

    playSoundEffect(AudioTypesEnum.Reset);
}

// |---------------------------| 🔊 Sound Effects 🔊 |-----------------------------|

// Uses the Web Audio API because old TVs can't play audio elements over HTTPS
const audioContextType = window.AudioContext || window.webkitAudioContext;
const audioContext = audioContextType ? new audioContextType() : null;

// iPhones mute the Web Audio API on silent mode without this
if (navigator.audioSession) {
    navigator.audioSession.type = 'playback';
}

function loadSoundEffect(audioData) {
    const request = new XMLHttpRequest();

    request.open('GET', audioData.filePath, true);
    request.responseType = 'arraybuffer';

    request.onload = function () {
        audioContext.decodeAudioData(
            request.response,
            function (audioBuffer) {
                audioData.buffer = audioBuffer;
            }
        );
    };

    request.send();
}

if (audioContext) {
    audioList.forEach(loadSoundEffect);
}

function playSoundEffect(audioType) {
    const audiosOfTypeList = audioList.filter(
        function (audioData) {
            return audioData.type === audioType;
        }
    );

    // Some audios have multiple variants, so each interaction plays one randomly
    const audioData = audiosOfTypeList[Math.floor(Math.random() * audiosOfTypeList.length)];

    // Browsers keep the audio suspended until the user clicks on something
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }

    const audioSource = audioContext.createBufferSource();

    audioSource.buffer = audioData.buffer;
    audioSource.connect(audioContext.destination);
    audioSource.start(0);
}

// |---------------------------| 💬 Item Info Modal 💬 |---------------------------|

function positionItemInfoModal(itemInfoModalWrapper, tradeItemDiv) {
    const npcTradeScreenDiv = document.getElementById('npc-trade-screen-div');

    const npcTradeScreenDivRect = npcTradeScreenDiv.getBoundingClientRect();
    const itemDivRect = tradeItemDiv.getBoundingClientRect();

    const itemDivLeftPosition = itemDivRect.left - npcTradeScreenDivRect.left;
    const itemDivTopPosition = itemDivRect.top - npcTradeScreenDivRect.top;

    const isItemOnRightScreenSide = itemDivLeftPosition >= npcTradeScreenDivRect.width / 2; // Divide the screen's width by two to check which side the item is
    const isItemOnFirstTopRowOfTheScreen = itemDivTopPosition <= npcTradeScreenDivRect.height / 4; // Divide the screen's height into four rows
                                                                                                   // to check whether the item is in the very first one
    isItemOnRightScreenSide
    ? itemInfoModalWrapper.classList.add('tail-on-right')
    : itemInfoModalWrapper.classList.add('tail-on-left');   
    
    isItemOnFirstTopRowOfTheScreen
    ? itemInfoModalWrapper.classList.add('tail-on-top')
    : itemInfoModalWrapper.classList.add('tail-on-bottom');     
}

function showItemInfoModal(tradeItemDiv, itemName, itemDisplayValue) {
    const itemInfoModalWrapper = document.createElement('div');
    itemInfoModalWrapper.id = 'item-info-modal-wrapper';

    itemInfoModalWrapper.innerHTML =
        '<table>'
            + '<tr>'
                + '<th>' + (isPageInPortuguese ? 'Nome:' : 'Name:') + '</th>'
                + '<td>' + itemName + '</td>'
            + '</tr>'
            + '<tr>'
                + '<th>' + (isPageInPortuguese ? 'Valor:' : 'Value:') + '</th>'
                + '<td>' + itemDisplayValue + '</td>'
            + '</tr>'
        + '</table>';

    tradeItemDiv.appendChild(itemInfoModalWrapper);

    positionItemInfoModal(itemInfoModalWrapper, tradeItemDiv);

    forceElementStylesUpdate(itemInfoModalWrapper);
    itemInfoModalWrapper.classList.add('showing-item-info-modal');
}

function scheduleItemInfoModal(tradeItemDiv, itemName, itemDisplayValue) {
    if (getIsMobileScreen()) {
        return;
    }

    // Each hover or click restarts the delay, only the latest schedule can show the modal
    const scheduleTime = Date.now().toString();
    tradeItemDiv.setAttribute('data-item-info-modal-schedule-time', scheduleTime);

    setTimeout(
        function () {
            // The mouse left the item, moved to another one or the user clicked it before the delay ended
            if (tradeItemDiv.getAttribute('data-item-info-modal-schedule-time') !== scheduleTime) {
                return;
            }

            showItemInfoModal(tradeItemDiv, itemName, itemDisplayValue);
        },
        1200
    );
}

function hideItemInfoModal() {
    const hoveredTradeItemDiv = document.querySelector('[data-item-info-modal-schedule-time]');
    const itemInfoModalWrapper = document.querySelector('#item-info-modal-wrapper.showing-item-info-modal');

    if (hoveredTradeItemDiv) {
        hoveredTradeItemDiv.removeAttribute('data-item-info-modal-schedule-time');
    }

    if (!itemInfoModalWrapper) {
        return;
    }

    itemInfoModalWrapper.classList.remove('showing-item-info-modal');

    // Waits for the fade out transition before removing the modal from the DOM
    setTimeout(
        function () {
            const itemInfoModalWrapperParent = itemInfoModalWrapper.parentNode;

            itemInfoModalWrapperParent.removeChild(itemInfoModalWrapper);
        },
        500
    );
}

// |-------------------------------| 📦 Preload 📦 |-------------------------------|

(function() {
    function addPreloadContainerToDOM() {
        const preloadContainer = document.createElement('div');
        preloadContainer.id = 'preload-container';

        preloadContainer.classList.add('hide');

        // NPC portrait and background images
        for (var idx = 0; idx < npcList.length; idx++) {
            const npc = npcList[idx];
            
            const portraitImg = document.createElement('img');
            portraitImg.src = npc.portraitImgPath;

            const backgroundImg = document.createElement('img');
            backgroundImg.src = npc.backgroundImgPath;

            preloadContainer.appendChild(portraitImg);
            preloadContainer.appendChild(backgroundImg);
        }

        // NPC type card images
        const npcTypeCardsBasePath = basePath + 'assets/pages/trading/img/npc-type-cards/';

        const npcTypeCardImgPathList = [
            npcTypeCardsBasePath + 'children.jpg',
            npcTypeCardsBasePath + 'adults.jpg',
            npcTypeCardsBasePath + 'infected.jpg'
        ];

        for (idx = 0; idx < npcTypeCardImgPathList.length; idx++) {
            const npcTypeCardImg = document.createElement('img');
            npcTypeCardImg.src = npcTypeCardImgPathList[idx];

            preloadContainer.appendChild(npcTypeCardImg);
        }

        // Item images
        for (idx = 0; idx < itemList.length; idx++) {
            const itemData = itemList[idx];

            const itemImg = document.createElement('img');
            itemImg.src = itemData.imgPath;

            preloadContainer.appendChild(itemImg);
        }

        // App interface images
        const genericAppImgFileNames = [
            'close-item-button.svg',
            'item-info-modal.svg',
            'back-button.svg',
            'reset-button.svg',
            'app-menu-background.jpg'
        ];

        for (idx = 0; idx < genericAppImgFileNames.length; idx++) {
            const appImgFileName = genericAppImgFileNames[idx];

            const appImg = document.createElement('img');
            appImg.src = tradeAppImgBasePath + appImgFileName;

            preloadContainer.appendChild(appImg);
        }

        document.body.appendChild(preloadContainer);
    }

    function loadTradingApp() {
        addPreloadContainerToDOM();

        const preloadContainer = document.getElementById('preload-container');

        const imagesToLoad = preloadContainer.querySelectorAll('img');
        
        const imagesToLoadQuantity = imagesToLoad.length;
        var loadedImagesQuantity = 0;

        function onImageLoad() {
            loadedImagesQuantity++;

            if (loadedImagesQuantity === imagesToLoadQuantity) {
                const loadingScreenDiv = document.getElementById('loading-screen-div');

                loadingScreenDiv.classList.add('hide');

                // Fixed for now since it always starts on the first screen
                openNPCTypeSelectionScreen();
            }
        }

        // The loader only waits for images
        for (var idx = 0; idx < imagesToLoad.length; idx++) {
            if (imagesToLoad[idx].complete) {
                onImageLoad();
            } else {
                imagesToLoad[idx].onload = onImageLoad;
                imagesToLoad[idx].onerror = onImageLoad;
            }
        }
    }
    
    loadTradingApp();   
})()