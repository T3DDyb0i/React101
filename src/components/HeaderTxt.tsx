//import { useState } from "react";

import ButtonAdd from "./ButtonAdd";

export default function HeaderTxt({ title, txtsize, status }: {title: string, txtsize: string, status: boolean }) {
    return (
        <>
            <h1 className={status ? "green-txt" : "red-txt"} style={{ fontSize: `${txtsize}px` }}>{title}</h1>
            <ButtonAdd />
        </>
    );
}