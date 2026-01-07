"use client";

import React, { useEffect, useRef } from 'react';

const StarCanvas: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width: number, height: number;
        let stars: Array<{ x: number, y: number, radius: number, alpha: number, speed: number }> = [];
        let meteors: Array<{ x: number, y: number, length: number, speed: number, angle: number }> = [];

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            initStars();
        };

        const initStars = () => {
            stars = [];
            const count = Math.floor((width * height) / 4000);
            for (let i = 0; i < count; i++) {
                stars.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    radius: Math.random() * 1.5,
                    alpha: Math.random(),
                    speed: Math.random() * 0.05
                });
            }
        };

        const drawStars = () => {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = '#FFF';

            stars.forEach(star => {
                ctx.globalAlpha = star.alpha;
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fill();

                star.alpha += star.speed * (Math.random() > 0.5 ? 1 : -1);
                if (star.alpha < 0.1) star.alpha = 0.1;
                if (star.alpha > 0.8) star.alpha = 0.8;
            });
        };

        const spawnMeteor = () => {
            if (meteors.length < 5 && Math.random() < 0.02) {
                meteors.push({
                    x: Math.random() * width,
                    y: 0,
                    length: Math.random() * 100 + 40,
                    speed: Math.random() * 12 + 8,
                    angle: Math.PI / 4
                });
            }
        };

        const drawMeteors = () => {
            meteors.forEach((meteor, index) => {
                const tailX = meteor.x - meteor.length * Math.cos(meteor.angle);
                const tailY = meteor.y - meteor.length * Math.sin(meteor.angle);

                const gradient = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
                gradient.addColorStop(0, 'rgba(255, 140, 0, 1)'); // DarkOrange tail start
                gradient.addColorStop(1, 'rgba(135, 206, 235, 0)'); // SkyBlue tail end

                ctx.lineWidth = 3;
                ctx.strokeStyle = gradient;
                ctx.beginPath();
                ctx.moveTo(meteor.x, meteor.y);
                ctx.lineTo(tailX, tailY);
                ctx.stroke();

                meteor.x += meteor.speed * Math.cos(meteor.angle);
                meteor.y += meteor.speed * Math.sin(meteor.angle);

                if (meteor.x > width || meteor.y > height) {
                    meteors.splice(index, 1);
                }
            });
        };

        const animate = () => {
            drawStars();
            spawnMeteor();
            drawMeteors();
            requestAnimationFrame(animate);
        };

        window.addEventListener('resize', resize);
        resize();
        animate();

        return () => window.removeEventListener('resize', resize);
    }, []);

    return <canvas id="star-canvas" ref={canvasRef} style={{ position: 'fixed', top: 0, left: 0, zIndex: -1 }} />;
};

export default StarCanvas;
