import { render, renderHook } from "@testing-library/react";
import { useArray } from "./useArray";
import { act } from "react";

describe('useArray Test Suite', () => {
    describe('useArray with number values', () => {
        const initialArray = [1, 2, 3, 4, 5, 6, 7];
        it("should return initial array", () => {
            // Arrange
            const renderResult = renderHook(() => useArray(initialArray));

            // Assert
            expect(renderResult.result.current.array).toEqual(initialArray)
        })
        // set
        // push
        // filter
        // update
        // remove
        // clear
        it("should set works properly", () => {
            // Arrange 
            const newArray = [1, 2, 3];
            const renderResult = renderHook(() => useArray(initialArray));

            // act
            act(() => {
                renderResult.result.current.set(newArray)
            })

            // assert
            expect(renderResult.result.current.array).toEqual(newArray)
        });

        it("should push works properly", () => {
            // Arrange 
            const renderResult = renderHook(() => useArray(initialArray));

            // act
            act(() => {
                renderResult.result.current.push(1)
            });

            // assert
            expect(renderResult.result.current.array).toEqual([...initialArray, 1])
        })
    })
})