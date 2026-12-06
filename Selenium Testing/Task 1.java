import org.openqa.selenium.By;s
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;

public class App {
s
    public static void main(String[] args) {

        WebDriver d = new ChromeDriver();
        d.get("https://www.automationexercise.com/");
        d.manage().window().maximize();
        try {
        	d.findElement(By.xpath("//*[@id=\"header\"]/div/div/div/div[2]/div/ul/li[/a")).click();
        }
        catch(Exception e) {
        	d.findElement(By.xpath("/html/body/header/div/div/div/div[2]/div/ul/li[4]/a")).click();
        }

    }
}
