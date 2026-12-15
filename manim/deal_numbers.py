from manim import *
from manim.utils.rate_functions import ease_out_cubic


class DealNumbers(Scene):
    """Animated USD 3,4 M -> Rp 62,56 T card for the RI-AS explainer (no LaTeX)."""

    def construct(self):
        self.camera.background_color = "#0A0B0D"

        kicker = Text("NILAI KOMITMEN BISNIS", font="DejaVu Sans", weight=BOLD,
                      font_size=30, color="#E8B04B")
        kicker.to_edge(UP, buff=1.6)

        usd = Text("USD", font="DejaVu Sans", weight=BOLD, font_size=110, color="#F4F1EA")
        num = Text("0,0", font="DejaVu Sans", weight=BOLD, font_size=190, color="#F4F1EA")
        mil = Text("MILIAR", font="DejaVu Sans", weight=BOLD, font_size=110, color="#F4F1EA")
        row = VGroup(usd, num, mil).arrange(RIGHT, buff=0.25, aligned_edge=DOWN)
        row.move_to(ORIGIN + UP * 0.35)
        num_center = num.get_center().copy()

        rp = Text("≈ Rp 62,56 TRILIUN", font="DejaVu Serif", weight=BOLD,
                  font_size=62, color="#E8B04B")
        rp.next_to(row, DOWN, buff=0.45)

        underline = Line(LEFT * 3, RIGHT * 3, stroke_width=4, color="#E8B04B")
        underline.next_to(kicker, DOWN, buff=0.35)

        self.play(FadeIn(kicker, shift=DOWN * 0.3), GrowFromCenter(underline), run_time=0.8)
        self.play(Write(usd), Write(mil), FadeIn(num), run_time=0.7)
        for v in ["1,1", "2,3", "3,4"]:
            nxt = Text(v, font="DejaVu Sans", weight=BOLD, font_size=190, color="#F4F1EA")
            nxt.move_to(num_center, aligned_edge=DOWN)
            self.play(Transform(num, nxt), run_time=0.75, rate_func=ease_out_cubic)
        self.play(FadeIn(rp, shift=UP * 0.25), run_time=0.8)
        self.wait(1.2)
        self.play(FadeOut(VGroup(kicker, underline, row, rp)), run_time=0.6)
