import { renderHook } from "@testing-library/react";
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
        });

        it("should filter works properly", () => {
            // arrange
            const renderResult = renderHook(() => useArray(initialArray));

            // act
            act(() => {
                renderResult.result.current.filter(value => value < 4)
            });

            // arrange 
            expect(renderResult.result.current.array).toEqual([1, 2, 3,]);
        });

        it("should update works properly", () => {
            // arrange
            const renderResult = renderHook(() => useArray(initialArray));

            // act
            act(() => {
                renderResult.result.current.update(0, 10)
            })

            // arrange 
            expect(renderResult.result.current.array).toEqual([10, ...initialArray.slice(1)]);
        });

        it("should remove works properly", () => {
            // arrange
            const renderResult = renderHook(() => useArray(initialArray));

            // act
            const lastIndex = initialArray.length - 1
            act(() => {
                renderResult.result.current.remove(lastIndex)
            })

            // arrange 
            expect(renderResult.result.current.array).toEqual([...initialArray.slice(0, lastIndex)]);
        });

        it("should clear works properly", () => {
            // arrange
            const renderResult = renderHook(() => useArray(initialArray));

            // act
            act(() => {
                renderResult.result.current.clear()
            })

            // assert
            expect(renderResult.result.current.array).toEqual([])
        });

    });

    describe("useArray with string values", () => {
        
    })
})