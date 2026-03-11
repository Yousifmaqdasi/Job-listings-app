

import { Response } from "express"
import jwt from 'jsonwebtoken';




export const generateAccessToken = (res: Response, userId: number ) => {
    
    const accessToken = jwt.sign(
        {userId: userId},
        process.env.JWT_ACCESS_TOKEN_SECRET!,
        {expiresIn: '30m'}
    )

    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 30 * 60 * 1000
    })
}


export const generateRefreshToken = (res: Response, userId: number ) => {
    
   const refreshToken = jwt.sign(
        {userId: userId},
        process.env.JWT_REFRESH_TOKEN_SECRET!,
        {expiresIn: '14d'}
    )

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 14 * 24 * 60 * 60 * 1000
    })
}




