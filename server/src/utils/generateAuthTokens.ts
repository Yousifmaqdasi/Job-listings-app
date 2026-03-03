

import { Response } from "express"
import jwt from 'jsonwebtoken';


export const generateAuthTokens = (res: Response, userId: number ) => {
    
    const accessToken = jwt.sign(
        {userId: userId},
        process.env.JWT_ACCESS_TOKEN_SECRET!,
        {expiresIn: '3h'}
    )
    
    const refreshToken = jwt.sign(
        {userId: userId},
        process.env.JWT_REFRESH_TOKEN_SECRET!,
        {expiresIn: '14d'}
    )

    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 3 * 60 * 60 * 1000
    })

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 14 * 24 * 60 * 60 * 1000
    })
}