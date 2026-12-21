"use client"


import { NAVDATA } from "@/_data/NAVDATA";
import { NavEntity, NavInterface } from "@/_entity/NavEntity";
import { create } from "zustand";



interface Props {
    isHome: boolean
    navList: NavInterface[]
    current: NavInterface
    setNavList: (i: NavInterface[]) => void
    setCurrent: (i: NavInterface) => void
}


export const useNavStore = create<Props>((set, get) => ({
    isHome: false,
    navList: NAVDATA,
    current: NavEntity,
    setCurrent: (i) => {
        set({
            current: i
        })
    },
    setNavList: (i) => {
        set({
            navList: i
        })
    },

}))