#!/usr/bin/env python3
"""Split pilot stories into narrator and character speech segments."""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / "docs"
TTS = Path(__file__).resolve().parent
PILOT_IDS = ["005", "010", "004", "825", "387"]
PHASE1_IDS = [
    "005", "148", "149", "151", "908",
    "010", "012", "143", "256", "343", "344", "676", "745", "754", "825", "893", "904",
    "011", "020", "028", "236", "307", "387",
    "440", "443", "444", "512", "782",
]
PHASE2_IDS = [
    "015", "018", "037", "039", "045", "046", "049", "060",
    "067", "071", "101", "150", "155", "166", "177", "184",
    "187", "208", "217", "218", "245", "247", "257", "259",
    "260", "261", "286", "297", "300", "306", "308", "313",
    "315", "319", "324", "356", "364", "381", "385", "411",
    "412", "421", "425", "439", "442", "453", "455", "462",
    "464", "466", "486", "491", "492", "506", "563", "611",
    "613", "635", "667", "677", "686", "778",
]
OPEN_Q = "“"
CLOSE_Q = "”"

SPEECH_VERBS = r"(?:said|asked|cried|called|answered|whispered|shouted|boomed|growled|dreamed)"

STORY_SPEAKERS = {
    "005": [
        (r"Broad-o[’']Brow", "bull"),
        (r"Father of Waking", "ass"),
        (r"\bBull\b", "bull"),
        (r"\bAss\b", "ass"),
        (r"\bmerchant\b", "merchant"),
        (r"\bfarm hand\b", "male"),
        (r"\bploughman\b", "male"),
    ],
    "010": [
        (r"\bfisherman\b", "fisherman"),
        (r"\bchild\b", "child"),
        (r"\bchildren\b", "child"),
    ],
    "004": [
        (r"\bShahrazad\b", "shahrazad"),
        (r"\bDunyazad\b", "dunyazad"),
        (r"\bwazir\b", "wazir"),
        (r"\bKing Shahryar\b", "king"),
        (r"\bking\b", "king"),
    ],
    "825": [
        (r"Ma[’']aruf", "maaruf"),
        (r"\bFatimah\b", "fatimah"),
        (r"pastry seller", "seller"),
        (r"\bseller\b", "seller"),
    ],
    "387": [
        (r"\bTawaddud\b", "tawaddud"),
        (r"Abu al-Husn", "abu"),
        (r"\bCaliph\b", "caliph"),
        (r"Harun al-Rashid", "caliph"),
        (r"chess player", "expert"),
        (r"\bexpert\b", "expert"),
        (r"\bprofessor\b", "expert"),
    ],
    "148": [
        (r"\bCrow\b", "crow"),
        (r"\bCat\b", "cat"),
    ],
    "149": [
        (r"\bMouse\b", "mouse"),
        (r"\bFlea\b", "flea"),
        (r"\bmerchant\b", "merchant"),
    ],
    "151": [
        (r"\bHedgehog\b", "hedgehog"),
        (r"wood-pigeon", "pigeon"),
        (r"\bpigeon\b", "pigeon"),
    ],
    "908": [
        (r"Prince Ali", "prince"),
        (r"\bPrince\b", "prince"),
        (r"\bbroker\b", "broker"),
        (r"\bshopkeeper\b", "shopkeeper"),
    ],
    "012": [
        (r"\bfisherman\b", "fisherman"),
        (r"\bjinni\b", "jinni"),
    ],
    "143": [
        (r"\bfox\b", "fox"),
        (r"\bwolf\b", "wolf"),
    ],
    "256": [
        (r"\bCaliph\b", "caliph"),
        (r"Harun al-Rashid", "caliph"),
        (r"Ja[’']afar", "jaafar"),
        (r"Ali the Persian", "ali"),
        (r"\bAli\b", "ali"),
    ],
    "343": [
        (r"simple man", "simple"),
        (r"\bsharper\b", "sharper"),
        (r"\bfirst\b", "sharper"),
        (r"\bsecond\b", "sharper2"),
    ],
    "344": [
        (r"simple man", "simple"),
        (r"\bsharper\b", "sharper"),
        (r"\bwife\b", "wife"),
        (r"\bdonkey\b", "ass"),
    ],
    "676": [
        (r"\bKhalifah\b", "khalifah"),
        (r"\bape\b", "ape"),
    ],
    "745": [
        (r"\bFakir\b", "fakir"),
        (r"rich man", "richman"),
    ],
    "754": [
        (r"blind man", "blind"),
        (r"\bcripple\b", "cripple"),
        (r"\boverseer\b", "overseer"),
        (r"kind-hearted worker", "worker"),
        (r"\bworker\b", "worker"),
    ],
    "893": [
        (r"\bHasan\b", "hasan"),
        (r"\bSa[’']di\b", "sadi"),
        (r"\bSa[’']d\b", "sad"),
    ],
    "904": [
        (r"Ali Khwajah", "ali"),
        (r"boy-judge", "boyjudge"),
        (r"\bCaliph\b", "caliph"),
        (r"olive-sellers", "seller"),
    ],
    "011": [
        (r"\bfisherman\b", "fisherman"),
        (r"\bgiant\b", "giant"),
        (r"\bdonkey\b", "ass"),
    ],
    "020": [
        (r"\bSultan\b", "sultan"),
        (r"\bprince\b", "prince"),
        (r"\bsorceress\b", "sorceress"),
    ],
    "028": [
        (r"look-out", "lookout"),
        (r"\bcaptain\b", "captain"),
        (r"\bAjib\b", "ajib"),
    ],
    "236": [
        (r"Husn Maryam", "husn"),
        (r"Ala al-Din", "ala"),
        (r"\bZubaydah\b", "zubaydah"),
    ],
    "307": [
        (r"King Sabur", "king"),
        (r"\bking\b", "king"),
        (r"\bsage\b", "sage"),
        (r"keeper of the hall", "keeper"),
    ],
    "440": [
        (r"\bSindbad\b", "sindbad"),
        (r"\bcaptain\b", "captain"),
    ],
    "443": [
        (r"\bSindbad\b", "sindbad"),
    ],
    "444": [
        (r"\bSindbad\b", "sindbad"),
        (r"one of them", "merchant"),
    ],
    "512": [
        (r"\bJudar\b", "judar"),
        (r"Al-Ra[’']ad", "jinni"),
        (r"Judar[’']s mother", "mother"),
        (r"\bmother\b", "mother"),
        (r"\bfriend\b", "friend"),
    ],
    "782": [
        (r"Abdullah of the land", "abdullah"),
        (r"\bAbdullah\b", "abdullah"),
        (r"\bmerman\b", "merman"),
        (r"\bfisherman\b", "abdullah"),
    ],
    "015": [
        (r"\bKing Sindibad\b", "sindibad"),
        (r"\bfalconer\b", "falconer015"),
        (r"\bking\b", "sindibad"),
    ],
    "018": [
        (r"\bspirit\b", "jinni"),
        (r"\byoung lady\b", "lady018"),
        (r"\bwazir\b", "wazir"),
        (r"\bSultan\b", "sultan"),
        (r"\bfigure\b", "figure018"),
        (r"\bfish\b", "fish018"),
    ],
    "037": [
        (r"\bjinniyah\b", "jinniyah037"),
        (r"\bifrit\b", "jinni"),
    ],
    "039": [
        (r"Badr al-Din", "badraldin"),
        (r"\bcook\b", "badraldin"),
        (r"\bAjib\b", "ajib039"),
        (r"\beunuch\b", "eunuch039"),
    ],
    "045": [
        (r"\bold woman\b", "oldwoman045"),
        (r"\byoung man\b", "youngman045"),
        (r"\bbarber\b", "silentman"),
    ],
    "046": [
        (r"\bSilent Man\b", "silentman"),
        (r"\bbarber\b", "silentman"),
        (r"\bCaliph\b", "caliph"),
    ],
    "049": [
        (r"tailor[’']s wife", "wife"),
        (r"\bKing of China\b", "king"),
        (r"\bKing\b", "king"),
        (r"\bbarber\b", "silentman"),
        (r"\bhunchback\b", "hunchback049"),
    ],
    "060": [
        (r"Shaykh Ibrahim", "ibrahim"),
        (r"Nur al-Din", "nuraldin"),
        (r"\bCaliph\b", "caliph"),
    ],
    "067": [
        (r"Kut al-Kulub", "kutalkulub"),
        (r"\bGhanim\b", "ghanim"),
    ],
    "071": [
        (r"Kut al-Kulub", "kutalkulub"),
        (r"Ghanim[’']s mother", "mother"),
        (r"his mother", "mother"),
        (r"the mother", "mother"),
        (r"\bFitnah\b", "fitnah"),
        (r"\bGhanim\b", "ghanim"),
    ],
    "101": [
        (r"King Zahr Shah", "zahrshah"),
        (r"Zahr Shah", "zahrshah"),
        (r"Sulayman Shah", "sulaymanshah"),
        (r"\bwazir\b", "wazir"),
        (r"\bminister\b", "wazir"),
        (r"\bking\b", "sulaymanshah"),
    ],
    "150": [
        (r"\bsparrow\b", "sparrow150"),
        (r"\bshepherd\b", "shepherd150"),
    ],
    "155": [
        (r"\bpeacock\b", "peacock155"),
        (r"\bking\b", "peacock155"),
        (r"\bfowler\b", "fowler155"),
        (r"\bsparrow\b", "sparrow155"),
    ],
    "166": [
        (r"King Shahriman", "shahriman"),
        (r"\bShahriman\b", "shahriman"),
        (r"Kamar al-Zaman", "kamaralzaman"),
        (r"\bwazir\b", "wazir"),
        (r"\bprince\b", "kamaralzaman"),
        (r"\bking\b", "shahriman"),
    ],
    "177": [
        (r"Kamar al-Zaman", "kamaralzaman"),
        (r"\bprince\b", "kamaralzaman"),
    ],
    "184": [
        (r"Kamar al-Zaman", "kamaralzaman"),
        (r"\bgardener\b", "gardener184"),
        (r"old man", "gardener184"),
    ],
    "187": [
        (r"Hayat al-Nufus", "hayat"),
        (r"Kamar al-Zaman", "kamaralzaman"),
        (r"\bBudur\b", "budur"),
    ],
    "208": [
        (r"Persian physician", "physician208"),
        (r"\bphysician\b", "physician208"),
        (r"\bnurse\b", "nurse208"),
        (r"Ni[’']amah", "niamah"),
        (r"\bNaomi\b", "naomi"),
    ],
    "217": [
        (r"Shams al-Din", "shams"),
        (r"Ala al-Din[’']s mother", "mother"),
        (r"his mother", "mother"),
        (r"\bmother\b", "mother"),
        (r"his father", "shams"),
        (r"Ala al-Din", "ala217"),
    ],
    "218": [
        (r"Shaykh Mohammed Samsam", "samsam"),
        (r"deputy of the market", "samsam"),
        (r"Shams al-Din", "shams"),
        (r"old cloth seller", "clothseller218"),
        (r"his mother", "mother"),
        (r"\bwoman\b", "woman218"),
        (r"Ala al-Din", "ala217"),
    ],
    "245": [
        (r"\bshepherd\b", "shepherd245"),
        (r"\bAbdullah\b", "abdullah245"),
    ],
    "247": [
        (r"\bIsaac\b", "isaac"),
        (r"\blady\b", "lady247"),
        (r"young women", "women247"),
    ],
    "257": [
        (r"Abu Yusuf", "abuyusuf"),
        (r"Harun al-Rashid", "caliph"),
        (r"\bCaliph\b", "caliph"),
        (r"\bservant\b", "servant257"),
    ],
    "259": [
        (r"Ja[’']afar", "jaafar"),
        (r"bean-seller", "beanseller259"),
        (r"\bseller\b", "beanseller259"),
        (r"\bmerchant\b", "beanseller259"),
    ],
    "260": [
        (r"Abu Mohammed", "lazybones"),
        (r"\bLazybones\b", "lazybones"),
        (r"Harun al-Rashid", "caliph"),
        (r"\bCaliph\b", "caliph"),
        (r"young servant", "servant260"),
        (r"\bservant\b", "servant260"),
    ],
    "261": [
        (r"Abu al-Muzaffar", "muzaffar"),
        (r"\bShaykh\b", "muzaffar"),
        (r"Abu Mohammed[’']s mother", "mother"),
        (r"\bmother\b", "mother"),
        (r"Abu Mohammed", "lazybones"),
        (r"\bmerchants?\b", "merchant"),
        (r"One of them", "diver261"),
        (r"\bAnother said", "otherdiver261"),
        (r"\bdivers?\b", "diver261"),
        (r"\bchildren\b", "child"),
    ],
    "286": [
        (r"former owner", "owner286"),
        (r"\bowner\b", "owner286"),
        (r"\btraveller\b", "man286"),
        (r"\bthe man\b", "man286"),
        (r"\bpoor man\b", "man286"),
        (r"\bhungry man\b", "man286"),
    ],
    "297": [
        (r"devout man", "devoutman297"),
        (r"\b[Tt]heir father\b", "devoutman297"),
        (r"\bthe father\b", "devoutman297"),
        (r"\bfamily\b", "wife"),
        (r"Their mother", "wife"),
        (r"A boy", "boy297"),
        (r"A woman", "woman297"),
        (r"fish-seller", "fishseller297"),
        (r"One child", "child"),
        (r"Another said", "son297"),
        (r"\bchild\b", "child"),
        (r"\bchildren\b", "child"),
        (r"\bbeggar\b", "beggar297"),
    ],
    "300": [
        (r"a voice", "voice300"),
        (r"chief of police", "chief300"),
        (r"the man\b", "man300"),
        (r"The man\b", "man300"),
        (r"A child", "child"),
    ],
    "306": [
        (r"King Sabur", "king"),
        (r"\b[Kk]ing\b", "king"),
        (r"\bIndian\b", "indian306"),
        (r"\bGreek\b", "greek306"),
        (r"\bPersian\b", "sage"),
    ],
    "308": [
        (r"Prince Kamar al-Akmar", "prince"),
        (r"Kamar al-Akmar", "prince"),
        (r"\b[Pp]rince\b", "prince"),
        (r"King Sabur", "king"),
        (r"\b[Kk]ing\b", "king"),
        (r"Persian sage", "sage"),
        (r"\bsage\b", "sage"),
        (r"\bpage\b", "page308"),
        (r"older rider", "rider308"),
    ],
    "313": [
        (r"Kamar al-Akmar", "prince"),
        (r"\bPrince\b", "prince"),
        (r"\bPersian\b", "sage"),
        (r"\bsage\b", "sage"),
        (r"\bKing\b", "king"),
        (r"Someone", "soldier313"),
    ],
    "315": [
        (r"Shams al-Nahar", "shams315"),
        (r"Kamar al-Akmar", "prince"),
        (r"\bPrince\b", "prince"),
        (r"\bKing\b", "king"),
    ],
    "319": [
        (r"Kamar al-Akmar", "prince"),
        (r"\bPrince\b", "prince"),
    ],
    "324": [
        (r"Uns al-Wujud", "uns"),
        (r"\bfisherman\b", "fisherman324"),
    ],
    "356": [
        (r"Al-Maamun", "maamun"),
        (r"\bCaliph\b", "maamun"),
        (r"chief builder", "builder356"),
        (r"\bbuilder\b", "builder356"),
    ],
    "364": [
        (r"Abd al-Rahman", "abdalrahman"),
    ],
    "381": [
        (r"\bAli\b", "ali381"),
        (r"\bservant\b", "servant381"),
        (r"\bVoice\b", "jinni"),
    ],
    "385": [
        (r"\bTawaddud\b", "tawaddud"),
        (r"Abu al-Husn", "abu"),
        (r"Harun al-Rashid", "caliph"),
        (r"\bCaliph\b", "caliph"),
        (r"\bHarun\b", "caliph"),
        (r"doctor of the law", "doctor385"),
        (r"\bdoctor\b", "doctor385"),
    ],
    "411": [
        (r"\bHasib\b", "hasib"),
        (r"\bwoodcutters?\b", "woodcutter411"),
        (r"one of the men", "woodcutter411"),
        (r"one of them", "woodcutter411"),
    ],
    "412": [
        (r"Queen of the Serpents", "queen412"),
        (r"\bQueen\b", "queen412"),
        (r"\bHasib\b", "hasib412"),
    ],
    "421": [
        (r"\bJanshah\b", "janshah"),
        (r"\bPrince\b", "janshah"),
    ],
    "425": [
        (r"\bJanshah\b", "janshah"),
        (r"\bcrier\b", "crier425"),
        (r"\bmerchant\b", "merchant425"),
    ],
    "439": [
        (r"Sindbad the Hammal", "hammal"),
        (r"Sindbad the Seaman", "sindbad"),
        (r"\bporter\b", "hammal"),
        (r"master of the house", "sindbad"),
        (r"\bhost\b", "sindbad"),
        (r"\bmerchant\b", "sindbad"),
        (r"\bpage\b", "page439"),
    ],
    "442": [
        (r"\bSindbad\b", "sindbad"),
        (r"\bcaptain\b", "captain"),
    ],
    "453": [
        (r"\bSindbad\b", "sindbad"),
        (r"\bSailors\b", "sailor453"),
    ],
    "455": [
        (r"\bSindbad\b", "sindbad"),
        (r"kindly man", "man455"),
        (r"\bthe man\b", "man455"),
    ],
    "462": [
        (r"\bTalib\b(?![’']s grandfather)", "talib"),
        (r"\bCaliph\b", "caliph"),
        (r"\bjinni\b", "jinni"),
        (r"\bfisherman\b", "fisherman"),
        (r"\bking\b", "king462"),
    ],
    "464": [
        (r"\bAbd al-Samad\b", "abdalsamad"),
        (r"\bshaykh\b", "abdalsamad"),
        (r"\bTalib\b", "talib"),
        (r"\bMusa\b", "musa"),
    ],
    "466": [
        (r"\bAbd al-Samad\b", "abdalsamad"),
        (r"\bshaykh\b", "abdalsamad"),
        (r"\bTalib\b", "talib"),
        (r"\bMusa\b", "musa"),
        (r"\brider\b", "rider466"),
    ],
    "486": [
        (r"\bold man\b", "oldman486"),
        (r"\byoung man\b", "youngman486"),
        (r"\byouth\b", "youngman486"),
    ],
    "491": [
        (r"\bChief of Police\b", "chief491"),
        (r"\bKazi\b", "kazi491"),
        (r"\bWazir\b", "wazir"),
        (r"\bKing\b", "king"),
        (r"\bcarpenter\b", "carpenter491"),
        (r"\blady\b", "lady491"),
    ],
    "492": [
        (r"\bChief of Police\b", "chief491"),
        (r"\bKazi\b", "kazi491"),
        (r"\bWazir\b", "wazir"),
        (r"\bKing\b", "king"),
        (r"\bcarpenter\b", "carpenter491"),
        (r"\bneighbour\b", "neighbour492"),
    ],
    "506": [
        (r"\bAbd al-Samad\b", "abdalsamad506"),
        (r"\bmagician\b", "abdalsamad506"),
        (r"\bstranger\b", "abdalsamad506"),
        (r"\bJudar\b", "judar"),
    ],
    "563": [
        (r"\bQueen Jan Shah\b", "janshah563"),
        (r"\bqueen\b", "janshah563"),
        (r"\bGharib\b", "gharib"),
        (r"\bwarders\b", "warder563"),
    ],
    "611": [
        (r"\bKing Shahriman\b", "shahriman"),
        (r"\bShahriman\b", "shahriman"),
        (r"\bking\b", "shahriman"),
        (r"\bher mother\b", "mother"),
        (r"\bSalih\b", "salih"),
        (r"\bbrother\b", "salih"),
        (r"\bJulnar\b", "julnar"),
    ],
    "613": [
        (r"\bBadr Basim\b", "badrbasim"),
        (r"\bnephew\b", "badrbasim"),
        (r"\bSalih\b", "salih"),
        (r"\buncle\b", "salih"),
        (r"\bJulnar\b", "julnar"),
    ],
    "635": [
        (r"\bHasan\b", "hasan635"),
        (r"\byoung man\b", "hasan635"),
        (r"\bPersian\b", "persian635"),
        (r"\bold man\b", "persian635"),
        (r"\bmother\b", "mother"),
    ],
    "667": [
        (r"\bHasan\b", "hasan635"),
        (r"\belder\b", "elderboy667"),
        (r"\byounger boy\b", "youngerboy667"),
    ],
    "677": [
        (r"\bKhalifah\b", "khalifah"),
        (r"\bfirst ape\b", "ape"),
        (r"\bsecond ape\b", "secondape677"),
        (r"\bthird ape\b", "thirdape677"),
        (r"\bape of Abu al-Sa[’']adat\b", "thirdape677"),
        (r"\bape\b", "thirdape677"),
    ],
    "686": [
        (r"\bKhalifah\b", "khalifah"),
        (r"\bold man\b", "oldman686"),
        (r"\bgirl\b", "girl686"),
    ],
    "778": [
        (r"Abdullah of the land", "abdullah"),
        (r"\bAbdullah\b", "abdullah"),
        (r"\bmerman\b", "merman"),
        (r"\bthe man\b", "merman"),
        (r"\bbaker\b", "baker778"),
        (r"\bwife\b", "wife"),
    ],
}

GENDER = {
    "narrator": None,
    "moral": None,
    "male": "m",
    "female": "f",
    "bull": "m",
    "ass": "m",
    "merchant": "m",
    "fisherman": "m",
    "child": "f",
    "shahrazad": "f",
    "wazir": "m",
    "dunyazad": "f",
    "king": "m",
    "maaruf": "m",
    "fatimah": "f",
    "seller": "m",
    "tawaddud": "f",
    "caliph": "m",
    "expert": "m",
    "abu": "m",
    "crow": "m",
    "cat": "f",
    "mouse": "f",
    "flea": "m",
    "hedgehog": "m",
    "pigeon": "m",
    "prince": "m",
    "broker": "m",
    "shopkeeper": "m",
    "jinni": "m",
    "fox": "m",
    "wolf": "m",
    "jaafar": "m",
    "ali": "m",
    "simple": "m",
    "sharper": "m",
    "sharper2": "m",
    "wife": "f",
    "khalifah": "m",
    "ape": "m",
    "fakir": "m",
    "richman": "m",
    "blind": "m",
    "cripple": "m",
    "overseer": "m",
    "worker": "m",
    "hasan": "m",
    "sadi": "m",
    "sad": "m",
    "boyjudge": "m",
    "giant": "m",
    "sultan": "m",
    "sorceress": "f",
    "lookout": "m",
    "captain": "m",
    "ajib": "m",
    "husn": "f",
    "ala": "m",
    "zubaydah": "f",
    "sage": "m",
    "keeper": "m",
    "sindbad": "m",
    "judar": "m",
    "mother": "f",
    "friend": "m",
    "abdullah": "m",
    "merman": "m",
    "sindibad": "m",
    "falconer015": "m",
    "lady018": "f",
    "fish018": "f",
    "figure018": "m",
    "jinniyah037": "f",
    "badraldin": "m",
    "ajib039": "m",
    "eunuch039": "m",
    "oldwoman045": "f",
    "youngman045": "m",
    "silentman": "m",
    "hunchback049": "m",
    "ibrahim": "m",
    "nuraldin": "m",
    "kutalkulub": "f",
    "ghanim": "m",
    "fitnah": "f",
    "sulaymanshah": "m",
    "zahrshah": "m",
    "sparrow150": "m",
    "shepherd150": "m",
    "sparrow155": "m",
    "peacock155": "m",
    "fowler155": "m",
    "shahriman": "m",
    "kamaralzaman": "m",
    "gardener184": "m",
    "budur": "f",
    "hayat": "f",
    "niamah": "m",
    "naomi": "f",
    "physician208": "m",
    "nurse208": "f",
    "shams": "m",
    "ala217": "m",
    "lady217": "f",
    "ladytwo217": "f",
    "ladythree217": "f",
    "samsam": "m",
    "clothseller218": "m",
    "woman218": "f",
    "trader218": "m",
    "tradertwo218": "m",
    "traderthree218": "m",
    "abdullah245": "m",
    "shepherd245": "m",
    "isaac": "m",
    "lady247": "f",
    "women247": "f",
    "abuyusuf": "m",
    "servant257": "m",
    "beanseller259": "m",
    "lazybones": "m",
    "servant260": "m",
    "muzaffar": "m",
    "diver261": "m",
    "otherdiver261": "m",
    "man286": "m",
    "owner286": "m",
    "devoutman297": "m",
    "boy297": "m",
    "woman297": "f",
    "fishseller297": "m",
    "son297": "m",
    "beggar297": "m",
    "voice300": "m",
    "chief300": "m",
    "man300": "m",
    "indian306": "m",
    "greek306": "m",
    "page308": "m",
    "rider308": "m",
    "soldier313": "m",
    "shams315": "f",
    "uns": "m",
    "fisherman324": "m",
    "maamun": "m",
    "builder356": "m",
    "abdalrahman": "m",
    "ali381": "m",
    "servant381": "m",
    "doctor385": "m",
    "hasib": "m",
    "woodcutter411": "m",
    "queen412": "f",
    "hasib412": "m",
    "janshah": "m",
    "crier425": "m",
    "merchant425": "m",
    "hammal": "m",
    "page439": "m",
    "sailor453": "m",
    "man455": "m",
    "talib": "m",
    "king462": "m",
    "musa": "m",
    "abdalsamad": "m",
    "rider466": "m",
    "oldman486": "m",
    "youngman486": "m",
    "lady491": "f",
    "chief491": "m",
    "kazi491": "m",
    "carpenter491": "m",
    "neighbour492": "m",
    "woman492": "f",
    "abdalsamad506": "m",
    "gharib": "m",
    "warder563": "m",
    "janshah563": "f",
    "julnar": "f",
    "salih": "m",
    "badrbasim": "m",
    "hasan635": "m",
    "persian635": "m",
    "elderboy667": "m",
    "youngerboy667": "m",
    "secondape677": "m",
    "thirdape677": "m",
    "oldman686": "m",
    "girl686": "f",
    "baker778": "m",
}


def load_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def names_in(text: str, story_id: str) -> list[tuple[int, str]]:
    found = []
    for pattern, role in STORY_SPEAKERS.get(story_id, []):
        for match in re.finditer(pattern, text):
            found.append((match.start(), role))
    found.sort()
    return found


def last_role(text: str, story_id: str, gender: str | None = None) -> str | None:
    found = names_in(text, story_id)
    if gender:
        found = [item for item in found if GENDER.get(item[1]) == gender]
    return found[-1][1] if found else None


def explicit_role(text: str, story_id: str) -> str | None:
    found = names_in(text, story_id)
    return found[0][1] if found else None


def split_chunks(paragraph: str) -> list[tuple[str, str, int, int]]:
    chunks = []
    i = 0
    n = len(paragraph)
    while i < n:
        if paragraph[i] == OPEN_Q:
            close = paragraph.find(CLOSE_Q, i + 1)
            if close < 0:
                chunks.append(("narr", paragraph[i:], i, n))
                break
            chunks.append(("quote", paragraph[i + 1 : close], i + 1, close))
            i = close + 1
        else:
            nxt = paragraph.find(OPEN_Q, i)
            if nxt < 0:
                nxt = n
            chunks.append(("narr", paragraph[i:nxt], i, nxt))
            i = nxt
    return chunks


def speaker_from_after(after: str, story_id: str, before_context: str) -> tuple[str | None, bool]:
    stripped = after.lstrip()
    named = re.match(
        rf"^,? ?{SPEECH_VERBS} (?:the )?(.+?)(?:\.|,|$)",
        stripped,
        flags=re.IGNORECASE,
    )
    if named:
        role = explicit_role(named.group(1), story_id)
        if role:
            return role, False
    pronoun = re.match(
        rf"^,? ?(he|she) {SPEECH_VERBS}\b",
        stripped,
        flags=re.IGNORECASE,
    )
    if pronoun:
        gender = "m" if pronoun.group(1).lower() == "he" else "f"
        role = last_role(before_context, story_id, gender)
        return role, role is None
    said_name = re.match(
        rf"^,? ?{SPEECH_VERBS} ([A-Z][^,.]+)",
        stripped,
    )
    if said_name:
        role = explicit_role(said_name.group(1), story_id)
        if role:
            return role, False
    return None, False


def speaker_from_before(before: str, story_id: str, before_context: str) -> tuple[str | None, bool]:
    tail = before.rstrip()
    if re.search(rf"{SPEECH_VERBS}", tail, flags=re.IGNORECASE) or re.search(
        r"thought", tail, flags=re.IGNORECASE
    ):
        named = last_role(tail, story_id)
        if named:
            return named, False
        if re.search(r"\bshe\b", tail, flags=re.IGNORECASE):
            role = last_role(before_context, story_id, "f")
            return role, role is None
        if re.search(r"\bhe\b", tail, flags=re.IGNORECASE):
            role = last_role(before_context, story_id, "m")
            return role, role is None
        return None, True
    named_before = last_role(tail, story_id)
    if named_before:
        return named_before, False
    return None, False


def spoken_wording(text: str) -> str:
    return text.replace("Allah", "God")


def clean_spoken(text: str) -> str:
    text = spoken_wording(text)
    text = text.replace(OPEN_Q, "").replace(CLOSE_Q, "")
    text = re.sub(r"\s+", " ", text).strip()
    return text


def split_story(story_id: str, cast: dict) -> dict:
    story = load_json(DOCS / "stories" / f"{story_id}.json")
    segments = []
    flags = []
    last_speaker = None
    story_so_far = ""

    for para_index, paragraph in enumerate(story["paragraphs"]):
        paragraph = spoken_wording(paragraph)
        chunks = split_chunks(paragraph)
        para_context = story_so_far + " " + paragraph
        i = 0
        while i < len(chunks):
            kind, text, start, end = chunks[i]
            spoken = clean_spoken(text)
            if kind == "narr":
                if spoken:
                    segments.append(
                        {
                            "role": "narrator",
                            "text": spoken,
                            "paraIndex": para_index,
                            "charStart": start,
                            "charEnd": end,
                        }
                    )
                i += 1
                continue

            before = chunks[i - 1][1] if i > 0 and chunks[i - 1][0] == "narr" else ""
            after = chunks[i + 1][1] if i + 1 < len(chunks) and chunks[i + 1][0] == "narr" else ""
            before_context = (story_so_far + " " + paragraph[: chunks[i][2]]).strip()
            role, unsure = speaker_from_after(after, story_id, before_context)
            continued = False
            if role is None:
                role, unsure = speaker_from_before(before, story_id, before_context)
            if role is None and last_speaker and i >= 2 and chunks[i - 2][0] == "quote":
                # Second quote in the same turn: “A,” he said, “B.”
                role = last_speaker
                continued = True
                unsure = False
            if role is None and last_speaker:
                role = last_speaker
                unsure = True
            if role is None:
                role = "male"
                unsure = True
            if (unsure and not continued) or role not in cast:
                flags.append(
                    {
                        "paraIndex": para_index,
                        "reason": "ambiguous_speaker",
                        "quote": spoken[:80],
                    }
                )
            last_speaker = role
            if spoken:
                segments.append(
                    {
                        "role": role,
                        "text": spoken,
                        "paraIndex": para_index,
                        "charStart": start,
                        "charEnd": end,
                    }
                )
            i += 1
        story_so_far += " " + paragraph

    moral = spoken_wording((story.get("moral") or "").strip())
    if moral:
        segments.append(
            {
                "role": "moral",
                "text": moral,
                "paraIndex": len(story["paragraphs"]),
                "charStart": 0,
                "charEnd": len(moral),
            }
        )

    roles = {key: cast[key] for key in sorted({seg["role"] for seg in segments} | {"narrator"})}
    return {
        "image": int(story_id),
        "reviewed": False,
        "roles": roles,
        "segments": segments,
        "flags": flags,
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--id", dest="story_id")
    args = parser.parse_args()
    cast = load_json(TTS / "cast.json")
    ids = [args.story_id] if args.story_id else PHASE1_IDS
    out_dir = TTS / "segments"
    out_dir.mkdir(parents=True, exist_ok=True)
    for story_id in ids:
        data = split_story(story_id, cast)
        path = out_dir / f"{story_id}.json"
        if path.is_file():
            previous = load_json(path)
            if previous.get("reviewed"):
                data["reviewed"] = True
        path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"{story_id}: {len(data['segments'])} segments, {len(data['flags'])} flags -> {path}")
        for flag in data["flags"]:
            print(f"  flag p{flag['paraIndex']}: {flag['reason']} :: {flag['quote']}")


if __name__ == "__main__":
    main()
