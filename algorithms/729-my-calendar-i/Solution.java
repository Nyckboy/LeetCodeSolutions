import java.util.*;

public class Solution {

    // Time Complexity: O(n log n)
    // Space Complexity: O(n)
    public static boolean[] solution(int[][] requests) {
        TreeMap<Integer, Integer> booked = new TreeMap<>(); // start -> end
        boolean[] result = new boolean[requests.length];

        for (int i = 0; i < requests.length; i++) {
            int c = requests[i][0], d = requests[i][1];

            // TODO 1: prev = booked.floorEntry(c) (could be null!)
            Map.Entry<Integer, Integer> prev = booked.floorEntry(c);
            // TODO 2: next = booked.ceilingEntry(c) (could be null!)
            Map.Entry<Integer, Integer> next = booked.ceilingEntry(c);
            // TODO 3: overlap with prev? → prev's end > c
            boolean prevOverlap = prev != null && prev.getValue() > c;
            boolean nextOverlap = next != null && next.getKey() < d;
            // TODO 4: overlap with next? → next's start < d
            if (prevOverlap || nextOverlap) {
                result[i] = false;
            } else {
                result[i] = true;
                booked.put(c, d);
            }
            // TODO 5: no overlap → booked.put(c, d), result[i] = true
        }
        return result;
    }

    public static void main(String[] args) {
        int[][] req = { { 10, 20 }, { 15, 25 }, { 20, 30 }, { 5, 10 }, { 8, 12 } };
        System.out.println(Arrays.toString(solution(req)));
        // expected: [true, false, true, true, false]
    }
}