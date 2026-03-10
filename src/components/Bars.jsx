import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

export default function Bars({
    array,
    keyIndex,
    comparedIndices = [],
    shiftedIndices = [],
    sortedUntil = -1,
    sortedIndices = [],
    speedMs = 500
}) {
    const svgRef = useRef();
    const wrapperRef = useRef();

    useEffect(() => {
        if (!wrapperRef.current || !array || array.length === 0) return;

        const width = wrapperRef.current.clientWidth;
        const height = 400;
        const margin = { top: 30, right: 20, bottom: 30, left: 20 };
        const innerWidth = width - margin.left - margin.right;
        const innerHeight = height - margin.top - margin.bottom;

        // Remove old SVG to prevent duplicates
        d3.select(svgRef.current).selectAll("*").remove();

        const svg = d3.select(svgRef.current)
            .attr("width", width)
            .attr("height", height);

        const g = svg.append("g")
            .attr("transform", `translate(${margin.left},${margin.top})`);

        // Scales
        const xScale = d3.scaleBand()
            .domain(d3.range(array.length))
            .range([0, innerWidth])
            .padding(0.2);

        const yScale = d3.scaleLinear()
            .domain([0, d3.max(array) || 100])
            .range([innerHeight, 0]);

        // Bind data
        const bars = g.selectAll(".bar-group")
            .data(array.map((val, i) => ({ val, i, id: `${val}-${i}` })));

        // Enter
        const barsEnter = bars.enter()
            .append("g")
            .attr("class", "bar-group")
            .attr("transform", d => `translate(${xScale(d.i)},0)`);

        // Add rectangles with rounded tops and soft pastel colors
        barsEnter.append("rect")
            .attr("y", d => yScale(d.val))
            .attr("width", xScale.bandwidth())
            .attr("height", d => innerHeight - yScale(d.val))
            .attr("rx", 6) // Smooth rounded corners
            .attr("ry", 6)
            .attr("fill", d => getColor(d.i, keyIndex, comparedIndices, shiftedIndices, sortedUntil, sortedIndices))
            .style("opacity", d => (keyIndex === d.i || comparedIndices.includes(d.i)) ? 1 : 0.85) // Slight opacity drop for inactive
            .style("transition", "opacity 0.3s ease"); // Soft fade for comparing

        // Add labels
        const showText = array.length <= 25;
        if (showText) {
            barsEnter.append("text")
                .text(d => d.val)
                .attr("y", d => yScale(d.val) - 10)
                .attr("x", xScale.bandwidth() / 2)
                .attr("text-anchor", "middle")
                .attr("fill", "#64748B") // slate-500 for better contrast on light theme
                .attr("font-size", "14px")
                .attr("font-weight", "600");
        }

    }, [array.length]);

    useEffect(() => {
        if (!wrapperRef.current || !array || array.length === 0) return;

        const width = wrapperRef.current.clientWidth;
        const margin = { top: 30, right: 20, bottom: 30, left: 20 };
        const innerWidth = width - margin.left - margin.right;

        const xScale = d3.scaleBand()
            .domain(d3.range(array.length))
            .range([0, innerWidth])
            .padding(0.2);

        const height = 400;
        const innerHeight = height - margin.top - margin.bottom;
        const yScale = d3.scaleLinear()
            .domain([0, d3.max(array) || 100])
            .range([innerHeight, 0]);

        const svg = d3.select(svgRef.current);

        // Update data binding
        const groups = svg.select("g").selectAll(".bar-group")
            .data(array.map((val, i) => ({ val, i })));

        // Animate positions / height and color softly
        const transitionData = groups.transition()
            .duration(speedMs * 0.85)
            .ease(d3.easeCubicInOut) // Very smooth easing for pastel theme
            .attr("transform", d => `translate(${xScale(d.i)},0)`);

        transitionData.select("rect")
            .attr("y", d => yScale(d.val))
            .attr("height", d => innerHeight - yScale(d.val))
            .attr("fill", d => getColor(d.i, keyIndex, comparedIndices, shiftedIndices, sortedUntil, sortedIndices))
            .style("opacity", d => (keyIndex === d.i || comparedIndices.includes(d.i)) ? 1 : 0.85);

        transitionData.select("text")
            .text(d => d.val)
            .attr("y", d => yScale(d.val) - 10)
            .attr("x", xScale.bandwidth() / 2);

    }, [array, keyIndex, comparedIndices, shiftedIndices, sortedUntil, sortedIndices, speedMs]);

    const getColor = (i, keyIndex, comparedIndices, shiftedIndices, sortedUntil, sortedIndices) => {
        if (i === keyIndex) return "var(--color-key)";
        if (comparedIndices.includes(i)) return "var(--color-compare)";
        if (shiftedIndices.includes(i)) return "var(--color-shift)";
        if (sortedIndices && sortedIndices.includes(i)) return "var(--color-sorted)";
        if (sortedUntil !== undefined && sortedUntil !== -1 && i <= sortedUntil) return "var(--color-sorted)";
        return "var(--color-default)";
    };

    return (
        <div
            ref={wrapperRef}
            className="w-full glass-panel rounded-2xl p-4 flex items-center justify-center overflow-hidden min-h-[440px] transition-all duration-500 relative"
        >
            <div className="absolute inset-0 bg-white/30 pointer-events-none rounded-2xl mix-blend-overlay"></div>
            <svg ref={svgRef} className="max-w-full drop-shadow-sm z-10"></svg>
        </div>
    );
}
