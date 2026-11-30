import java.util.*;

public class Solution {

    // Time Complexity: O(n)
    // Space Complexity: O(1)
    public static int solution(int[] logs, int k) {
        int left = 0;
        int zeros = 0;  // zeros inside the current window
        int best = 0;

        for (int right = 0; right < logs.length; right++) {
            // TODO 1: if logs[right] is 0 → zeros++
            if (logs[right] == 0) {
                zeros++;
            }
            // TODO 2: while zeros > k:
            //           if logs[left] is 0 → zeros--
            //           left++
            while (zeros > k) {
                if (logs[left] == 0) {
                    zeros--;
                }
                left++;
            }
            // if (zeros > k) {
            //     if (logs[left] == 0) {
            //         zeros--;
            //     }
            //     left++;
            // }
            // TODO 3: window is valid → update best with its length
            if (best < right - left + 1) {
                best = right - left + 1;
            }
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(solution(new int[]{1,1,0,0,1,1,1,0,1}, 2));            // 7
        System.out.println(solution(new int[]{1,1,0,0,1,1,1,0,1}, 0));            // 3
        System.out.println(solution(new int[]{1,0,0,1,1}, 1));                    // 3
        System.out.println(solution(new int[]{1,1,1,0,0,0,0,1,1,0,1,1,0,1,1}, 2)); // 8
        System.out.println(solution(new int[]{0,0,0}, 0));                        // 0
        System.out.println(solution(new int[]{0,0,0}, 3));                        // 3
    }
}