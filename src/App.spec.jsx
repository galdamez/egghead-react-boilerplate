import React from 'react'
import {describe, expect, it} from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App.jsx'

describe('App', () => {
    it('increments, decrements, and shows the warning above ten', async () => {
        const user = userEvent.setup()
        render(<App />)

        expect(screen.getByText('Count: 0')).toBeTruthy()

        for (let count = 0; count < 11; count += 1) {
            await user.click(screen.getByRole('button', {name: '+'}))
        }

        expect(screen.getByText('Count: 11')).toBeTruthy()
        expect(await screen.findByText('Take it easy!')).toBeTruthy()

        await user.click(screen.getByRole('button', {name: '-'}))

        expect(screen.getByText('Count: 10')).toBeTruthy()
        expect(screen.queryByText('Take it easy!')).toBeNull()
    })
})