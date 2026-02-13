

export const notFound = (message = 'Not Found') => {
    const error = new Error(message) as Error & {status: number}
    error.status = 404
    return error
}

