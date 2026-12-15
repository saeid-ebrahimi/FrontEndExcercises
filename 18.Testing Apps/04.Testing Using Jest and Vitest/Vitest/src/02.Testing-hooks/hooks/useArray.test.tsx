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
        const initialArray = ["John", "Jane", "James", "Jones"];

        it("should render initial values", () => {
            // arrange
            const renderResult = renderHook(() => useArray(initialArray));

            // assert
            expect(renderResult.result.current.array).toEqual(initialArray);
        });

        it("should set works properly", () => {
            // arrange
            const renderResult = renderHook(() => useArray(initialArray));

            //act
            const newArray = ["Ive", "Adam"]
            act(() => {
                renderResult.result.current.set(newArray);
            });

            // assert 
            expect(renderResult.result.current.array).toEqual(newArray)
        });

        it("should push set properly", () => {
            //arrange
            const renderResult = renderHook(() => useArray(initialArray));

            // act
            act(() => {
                renderResult.result.current.push("Sam");
            })

            // assert
            expect(renderResult.result.current.array).toEqual([...initialArray, "Sam"])
        });

        it("should filter works properly", () => {
            //arrange
            const renderResult = renderHook(() => useArray(initialArray));

            // act
            const filterFunction = (value: string) => value.toLowerCase().startsWith("jo")
            act(() => {
                renderResult.result.current.filter(filterFunction)
            });

            // assert
            expect(renderResult.result.current.array).toEqual(initialArray.filter(filterFunction))

        });

        it("should update works properly", () => {
            //arrange
            const renderResult = renderHook(() => useArray(initialArray));

            // act
            act(() => {
                renderResult.result.current.update(0, "Jack");
            });

            // assert
            expect(renderResult.result.current.array).toEqual(["Jack", ...initialArray.slice(1, initialArray.length)]);
        });

        it("should remove works properly", () => {
            // arrange
            const renderResult = renderHook(() => useArray(initialArray));

            // act
            act(() => {
                renderResult.result.current.remove(0)
            });

            // assert
            expect(renderResult.result.current.array).toEqual(initialArray.slice(1))
        });

        it("should clear works properly", () => {
            // arrange
            const renderResult = renderHook(() => useArray(initialArray));

            // act
            act(() => {
                renderResult.result.current.clear()
            });

            // assert
            expect(renderResult.result.current.array).toEqual([])
        })
    })
})