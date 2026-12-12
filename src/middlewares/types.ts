export type ErrorResponse = {
    message: string,
    trace: string | undefined
    errors: {
        [key: string]: string,
    },
}